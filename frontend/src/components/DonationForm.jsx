import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import donationSchema from "../lib/donationSchema";

const DonationForm = ({ onAdd }) => {
  const [successMessage, setSuccessMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      foodItem: "",
      donorEmail: "",
      quantityKg: "",
      category: "Cooked Meals",
    },
  });

  const onSubmit = (data) => {
    if (onAdd) onAdd(data);
    setSuccessMessage(`Donation "${data.foodItem}" added successfully!`);
    reset();
    setTimeout(() => setSuccessMessage(""), 4000);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 p-6 border border-gray-200 rounded-xl bg-white shadow-sm"
    >
      <div>
        <h3 className="font-bold text-gray-900 text-lg">Add Food Donation</h3>
        <p className="text-gray-500 text-xs mt-0.5">
          Fill in surplus food details with client-side validation
        </p>
      </div>

      {successMessage && (
        <div className="p-3 bg-sky-50 border border-sky-200 text-sky-800 rounded-lg text-xs font-medium">
          {successMessage}
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">
          Food Item Name
        </label>
        <input
          {...register("foodItem")}
          placeholder="e.g. Fresh Bakery Loaves"
          className="border border-gray-300 p-2 rounded-lg w-full text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        {errors.foodItem && (
          <p className="text-rose-600 text-xs mt-1">{errors.foodItem.message}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">
          Donor Email Address
        </label>
        <input
          type="email"
          {...register("donorEmail")}
          placeholder="e.g. donor@foodrescue.example"
          className="border border-gray-300 p-2 rounded-lg w-full text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        {errors.donorEmail && (
          <p className="text-rose-600 text-xs mt-1">{errors.donorEmail.message}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">
          Quantity (kg)
        </label>
        <input
          type="number"
          {...register("quantityKg")}
          placeholder="e.g. 25"
          className="border border-gray-300 p-2 rounded-lg w-full text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        {errors.quantityKg && (
          <p className="text-rose-600 text-xs mt-1">{errors.quantityKg.message}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">
          Food Category
        </label>
        <select
          {...register("category")}
          className="border border-gray-300 p-2 rounded-lg w-full text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="Cooked Meals">Cooked Meals</option>
          <option value="Bakery & Bread">Bakery & Bread</option>
          <option value="Fresh Produce">Fresh Produce</option>
          <option value="Packaged Dry Goods">Packaged Dry Goods</option>
          <option value="Dairy & Beverages">Dairy & Beverages</option>
        </select>
        {errors.category && (
          <p className="text-rose-600 text-xs mt-1">{errors.category.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-medium py-2.5 px-4 rounded-lg text-sm shadow-sm transition disabled:opacity-50"
      >
        {isSubmitting ? "Submitting..." : "Publish Donation"}
      </button>
    </form>
  );
};

export default DonationForm;
