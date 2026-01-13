import mongoose from 'mongoose';

const extractedSourceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true
  },

  researchSessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "researchSession",
    required: true
  },

  sourceType: {
    type: String,
    enum: ["PDF", "DOCX", "XLSX", "URL"],
    required: true
  },

  sourceName: String,
  sourceValue: String,
  extractedText: String

}, 
    { 
        timestamps: true 
    }
);


const extractModel = mongoose.model("extractedSource", extractedSourceSchema)

export default extractModel;
