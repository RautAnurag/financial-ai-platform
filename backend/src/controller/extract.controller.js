import fs from "fs";
import extractModel from "../models/ExtractedSource.model.js";
import { extractPdfText, extractDocText, extractExcelText, extractUrlText } from "../Utilities/extractors/index.js";


async function extractFile(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "File is required" });
    }

    const { path, mimetype, originalname } = req.file;


    let extractedText = "";
    let sourceType = "";

    // PDF
    if (mimetype === "application/pdf") {
      extractedText = await extractPdfText(path);
      sourceType = "PDF";
    } 
    else if (
      mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      extractedText = await extractDocText(path);
      sourceType = "DOCX";
    } 
    else if (
      mimetype === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    ) {
      extractedText = extractExcelText(path);
      sourceType = "XLSX";
    } 
    else {
      return res.status(400).json({ message: "Unsupported file type" });
    }

    const savedData = await extractModel.create({
      userId: req.user._id,
      sourceType,
      sourceName: originalname,
      sourceValue: path,
      extractedText
    });

    // optional cleanup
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
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ message: "URL is required" });
    }

    const extractedText = await extractUrlText(url);

    const savedData = await extractModel.create({
      userId: req.user._id,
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
    const data = await extractModel.find({
      userId: req.user._id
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
