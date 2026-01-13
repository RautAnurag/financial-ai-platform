import fs from "fs";
import extractModel from "../models/ExtractedSource.model.js";
import { extractPdfText, extractDocText, extractExcelText, extractUrlText } from "../Utilities/extractors/index.js";


async function extractFile(req, res) {
  try {
    const { sessionId } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: "File is required" });
    }

    const { path, mimetype, originalname } = req.file;

    let extractedText = "";
    let sourceType = "";

    if (mimetype === "application/pdf") {
      extractedText = await extractPdfText(path);
      sourceType = "PDF";
    } 
    else if (mimetype.includes("wordprocessingml")) {
      extractedText = await extractDocText(path);
      sourceType = "DOCX";
    } 
    else if (mimetype.includes("spreadsheetml")) {
      extractedText = extractExcelText(path);
      sourceType = "XLSX";
    } 
    else {
      return res.status(400).json({ message: "Unsupported file type" });
    }

    const savedData = await extractModel.create({
      userId: req.user._id,
      researchSessionId: sessionId,   // ✅ IMPORTANT
      sourceType,
      sourceName: originalname,
      sourceValue: path,
      extractedText
    });

    if (fs.existsSync(path)) fs.unlinkSync(path);

    res.status(201).json({
      message: "File extracted successfully",
      data: savedData
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function extractUrl(req, res) {
  try {
    const { sessionId } = req.params;
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ message: "URL is required" });
    }

    const extractedText = await extractUrlText(url);

    const savedData = await extractModel.create({
      userId: req.user._id,
      researchSessionId: sessionId,
      sourceType: "URL",
      sourceName: url,
      sourceValue: url,
      extractedText
    });

    res.status(201).json({
      message: "URL extracted successfully",
      data: savedData
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function extractList(req, res) {
  try {
    const { sessionId } = req.params;

    const data = await extractModel.find({
      userId: req.user._id,
      researchSessionId: sessionId
    }).sort({ createdAt: -1 });

    res.status(200).json(data);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


export default {
  extractFile,
  extractUrl,
  extractList
};
