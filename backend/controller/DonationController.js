import Donation, { DONATION_STATUSES } from "../model/Donation.js";
import cloudinary from "../config/cloudinary.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

export const getDonations = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && DONATION_STATUSES.includes(req.query.status)) {
      filter.status = req.query.status;
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 50));

    const donations = await Donation.find(filter)
      .populate("donorId", "name email role")
      .populate("reservedBy", "name email organizationName")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json(donations);
  } catch (err) {
    next(err);
  }
};

export const addDonation = async (req, res, next) => {
  try {
    let imageUrl = "";
    let imagePublicId = "";
    if (req.file) {
      const uploaded = await uploadToCloudinary(req.file.buffer, "food-donations");
      imageUrl = uploaded.secure_url;
      imagePublicId = uploaded.public_id;
    }

    const donation = await Donation.create({
      foodItem: req.body.foodItem,
      description: req.body.description || "",
      category: req.body.category,
      quantityKg: req.body.quantityKg,
      donorId: req.user._id,
      donorEmail: req.user.email,
      pickupAddress: req.body.pickupAddress || "",
      preparationDate: req.body.preparationDate || null,
      expiryDate: req.body.expiryDate || null,
      availableUntil: req.body.availableUntil || null,
      status: "Available",
      imageUrl,
      imagePublicId,
    });

    const populated = await Donation.findById(donation._id).populate("donorId", "name email role");
    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
};

export const getDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findById(req.params.id)
      .populate("donorId", "name email role")
      .populate("reservedBy", "name email organizationName");
    if (!donation) return res.status(404).json({ message: "Donation not found", success: false });
    res.status(200).json(donation);
  } catch (err) {
    next(err);
  }
};

export const reserveDonation = async (req, res, next) => {
  try {
    const updated = await Donation.findOneAndUpdate(
      { _id: req.params.id, status: "Available" },
      { status: "Reserved", reservedBy: req.user._id },
      { new: true }
    )
      .populate("donorId", "name email role")
      .populate("reservedBy", "name email organizationName");

    if (!updated) {
      return res.status(409).json({
        message: "Donation is no longer available for reservation",
        success: false,
      });
    }
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

export const updateDonation = async (req, res, next) => {
  try {
    const existing = await Donation.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: "Donation not found", success: false });

    const isOwner = String(existing.donorId) === String(req.user._id);
    if (!isOwner && req.user.role !== "Admin") {
      return res.status(403).json({ message: "Not authorized to edit this donation", success: false });
    }

    const updates = {
      foodItem: req.body.foodItem,
      description: req.body.description ?? existing.description,
      category: req.body.category,
      quantityKg: req.body.quantityKg,
      pickupAddress: req.body.pickupAddress ?? existing.pickupAddress,
      ...(req.body.status && { status: req.body.status }),
    };

    const donation = await Donation.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    })
      .populate("donorId", "name email role")
      .populate("reservedBy", "name email organizationName");

    res.status(200).json(donation);
  } catch (err) {
    next(err);
  }
};

export const deleteDonation = async (req, res, next) => {
  try {
    const existing = await Donation.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: "Donation not found", success: false });

    const isOwner = String(existing.donorId) === String(req.user._id);
    if (!isOwner && req.user.role !== "Admin") {
      return res.status(403).json({ message: "Not authorized to delete this donation", success: false });
    }

    await Donation.findByIdAndDelete(req.params.id);
    if (existing.imagePublicId) {
      await cloudinary.uploader.destroy(existing.imagePublicId).catch(() => {});
    }
    res.status(200).json({ message: "Deleted successfully", success: true });
  } catch (err) {
    next(err);
  }
};
