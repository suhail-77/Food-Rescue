const validateSchema = (req, res, next) => {
  const { foodItem, donorEmail, category, quantityKg } = req.body;

  if (
    typeof foodItem !== "string" ||
    typeof donorEmail !== "string" ||
    typeof category !== "string" ||
    typeof quantityKg !== "number" ||
    Number.isNaN(quantityKg)
  ) {
    return res.status(400).json({ message: "invalid input" });
  }

  const trimmedFood = foodItem.trim();
  const trimmedEmail = donorEmail.trim();
  const trimmedCategory = category.trim();

  if (!trimmedFood || !trimmedEmail || !trimmedCategory || quantityKg < 1 || quantityKg > 500) {
    return res.status(400).json({ message: "invalid input" });
  }

  req.body.foodItem = trimmedFood;
  req.body.donorEmail = trimmedEmail;
  req.body.category = trimmedCategory;

  next();
};

export default validateSchema;
