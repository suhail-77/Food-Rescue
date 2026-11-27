import { z } from "zod";

export const donationSchema = z.object({
  foodItem: z
    .string()
    .trim()
    .min(2, "Food item must be at least 2 characters")
    .max(50, "Food item must not exceed 50 characters")
    .transform((val) => val.toUpperCase()),
  donorEmail: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Donor email is required")
    .email("Please enter a valid email address"),
  quantityKg: z.coerce
    .number({ invalid_type_error: "Quantity must be a number" })
    .int("Quantity must be a whole number")
    .min(1, "Minimum donation quantity is 1 kg")
    .max(500, "Maximum donation quantity is 500 kg"),
  category: z
    .string()
    .min(1, "Please select a food category"),
});

export default donationSchema;
