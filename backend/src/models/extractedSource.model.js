import mongoose from 'mongoose';

const ExtractedSourceSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  sourceType: String,       // URL | PDF | DOC | XLSX
  sourceName: String,
  sourceValue: String,
  extractedText: String
}, 
    { 
        timestamps: true 
    }
);

const extractModel = mongoose.model("ExtractedSource", ExtractedSourceSchema)

export default extractModel;
