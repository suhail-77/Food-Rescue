import { chatWithRescueAi, improveDonationDraft } from "../services/aiService.js";

export const postAiChat = async (req, res, next) => {
  try {
    const { message, conversationId } = req.body;
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ success: false, message: "Message is required" });
    }
    if (message.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Message exceeds maximum length of 1000 characters",
      });
    }

    const result = await chatWithRescueAi({
      message: message.trim(),
      conversationId,
      user: req.user,
    });

    res.status(200).json({
      success: true,
      reply: result.reply,
      conversationId: result.conversationId,
    });
  } catch (err) {
    next(err);
  }
};

export const postImproveDonation = async (req, res, next) => {
  try {
    const { foodItem, quantityKg, category } = req.body;
    if (typeof foodItem !== "string" || !foodItem.trim()) {
      return res.status(400).json({ success: false, message: "foodItem is required" });
    }

    const suggestion = await improveDonationDraft({
      foodItem: foodItem.trim(),
      quantityKg,
      category,
    });

    res.status(200).json({ success: true, suggestion });
  } catch (err) {
    next(err);
  }
};
