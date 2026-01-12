import fs from "fs";
import * as pdfParse from "pdf-parse";
import mammoth from "mammoth";
import xlsx from "xlsx";
import axios from "axios";
import * as cheerio from 'cheerio';

export const extractPdfText = async (filePath) => {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  return data.text;
};



export const extractDocText = async (filePath) => {
  const result = await mammoth.extractRawText({ path: filePath });
  return result.value;
};


export const extractExcelText = (filePath) => {
  const workbook = xlsx.readFile(filePath);
  let text = "";

  workbook.SheetNames.forEach(sheet => {
    const data = xlsx.utils.sheet_to_csv(workbook.Sheets[sheet]);
    text += data + "\n";
  });

  return text;
};


export const extractUrlText = async (url) => {
  const { data } = await axios.get(url);
  const $ = cheerio.load(data);
  return $("body").text().replace(/\s+/g, " ").trim();
};
