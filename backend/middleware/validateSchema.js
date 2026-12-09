import { DONATION_CATEGORIES, DONATION_STATUSES } from "../model/Donation.js";

const validateSchema = (req, res, next) => {
  const { foodItem, category, quantityKg, status } = req.body;
  const qty = Number(quantityKg);

  if (
    typeof foodItem !== "string" ||
    !foodItem.trim() ||
    typeof category !== "string" ||
    !DONATION_CATEGORIES.includes(category.trim()) ||
    Number.isNaN(qty) ||
    qty < 1 ||
    qty > 500
  ) {
    return res.status(400).json({
      message: `invalid input: foodItem, valid category (${DONATION_CATEGORIES.join(", ")}), and quantityKg (1-500) are required`,
      success: false,
    });
  }

  if (status !== undefined && !DONATION_STATUSES.includes(status)) {
    return res.status(400).json({ message: "invalid donation status", success: false });
  }

  req.body.foodItem = foodItem.trim();
  req.body.category = category.trim();
  req.body.quantityKg = qty;
  if (typeof req.body.description === "string") req.body.description = req.body.description.trim();
  if (typeof req.body.pickupAddress === "string") req.body.pickupAddress = req.body.pickupAddress.trim();

  next();
};

export default validateSchema;
