import Donation from "../model/Donation.js";

export const getDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find();
    res.status(200).json(donations);
  } catch (err) {
    next(err);
  }
};

export const addDonation = async (req, res, next) => {
  try {
    const donation = await Donation.create(req.body);
    res.status(201).json(donation);
  } catch (err) {
    next(err);
  }
};

export const getDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }
    res.status(200).json(donation);
  } catch (err) {
    next(err);
  }
};

export const updateDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }
    res.status(200).json(donation);
  } catch (err) {
    next(err);
  }
};

export const deleteDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findByIdAndDelete(req.params.id);
    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }
    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    next(err);
  }
};
