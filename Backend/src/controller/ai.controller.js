import aiService from '../services/ai.service.js';

const getReview = async (req, res) => {
  const { code } = req.body;

  try {
    const aiResponse = await aiService.getReview(code);
    return res.send(aiResponse);   // <-- FIX HERE
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).send("Internal Server Error");
  }
};

export default {
    getReview,
};

