import researchSessionModel from "../models/researchSession.model.js";

async function createSession (req, res) {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const session = await researchSessionModel.create({
      userId: req.user._id,
      title,
      description
    });

    res.status(201).json({
      message: "Research session created successfully",
      data: session
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export default {
    createSession
}