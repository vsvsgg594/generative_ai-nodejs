import express from "express";
import {uploadExcel} from "./multer-config.js";
import {uploadDocument} from "./file-uplaod-controller.js";

const router=express.Router();
router.post("/uploads",uploadExcel.single("file"),uploadDocument)


export default router;

// npm install aws-sdk multer multer-s3
// import AWS from "aws-sdk";

// AWS.config.update({
//   accessKeyId: process.env.AWS_ACCESS_KEY,
//   secretAccessKey: process.env.AWS_SECRET_KEY,
//   region: process.env.AWS_REGION, 
// });

// export const s3 = new AWS.S3();
// import multer from "multer";
// import multerS3 from "multer-s3";
// import path from "path";
// import { s3 } from "./aws";

// export const uploadFile = multer({
//   storage: multerS3({
//     s3,
//     bucket: process.env.AWS_S3_BUCKET!,
//     acl: "public-read", // or private
//     key: (req, file, cb) => {
//       const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
//       const ext = path.extname(file.originalname);
//       cb(null, `uploads/${unique}${ext}`);
//     },
//   }),

//   fileFilter: (req, file, cb) => {
//     if (!file.originalname.match(/\.(xlsx|xls|pdf)$/i)) {
//       return cb(new Error("Only Excel or PDF files allowed!"), false);
//     }
//     cb(null, true);
//   },
// });

// app.post("/upload", uploadFile.single("file"), (req, res) => {
//   return res.json({
//     message: "File uploaded successfully",
//     fileUrl: req.file.location, // IMPORTANT
//   });
// });
// // -----------------------------------
// ocr
// import express from "express";
// import multer from "multer";
// import { extractMedicalDocument } from "./vision.js";

// const app = express();
// const upload = multer({ dest: "uploads/" });

// app.post("/extract", upload.single("file"), async (req, res) => {
//   const result = await extractMedicalDocument(req.file.path);

//   res.json({
//     success: true,
//     extractedText: result.fullText,
//     blocks: result.blocks,
//     pages: result.pages,
//   });
// });

// app.listen(3000, () => console.log("OCR Server running on 3000"));
// import { openai } from "./openai.js"; // or Gemini/Claude

// export async function askAI(userQuestion, extractedText) {
//   const prompt = `
// You are a medical assistant.
// Use ONLY the extracted medical report data below.

// --- EXTRACTED REPORT ---
// ${extractedText}

// --- QUESTION ---
// ${userQuestion}

// Rules:
// - Explain meaning only
// - If values are abnormal, explain reason
// - Do NOT diagnose disease
// - Do NOT prescribe medicine
// - Suggest doctor visit when needed
//   `;

//   const completion = await openai.chat.completions.create({
//     model: "gpt-4o",
//     messages: [{ role: "user", content: prompt }],
//   });

//   return completion.choices[0].message;
// }
// 5. Extract Medicine Name from Photo

// Google Vision gives labels + detected text → extremely useful.

// export async function extractMedicineName(path) {
//   const [result] = await client.textDetection(path);

//   const text = result.textAnnotations[0]?.description || "";

//   // Basic cleaning
//   const lines = text.split("\n").map(l => l.trim());

//   // Simple medicine name detection
//   const medicineCandidates = lines.filter(l =>
//     l.match(/mg|tablet|capsule|syrup|injection/i)
//   );

//   return {
//     rawText: text,
//     medicineName: medicineCandidates[0] || null,
//   };
// }
// You said:
// can you tell excat which api i enable

// Download the JSON and add it to your backend folder as:

// google-credentials.json

// Step 4 — Install Library
// Node.js
// npm install @google-cloud/vision

// Python
// pip install google-cloud-vision

// 🚀 2. BASIC OCR (Simple Text Extraction)
// Node.js
// import vision from '@google-cloud/vision';

// const client = new vision.ImageAnnotatorClient({
//   keyFilename: './google-credentials.json',
// });

// export async function extractTextFromImage(path) {
//   const [result] = await client.textDetection(path);
//   const detections = result.textAnnotations;

//   return {
//     fullText: detections[0]?.description || "",
//     words: detections.slice(1).map(d => d.description),
//   };
// }

// Use:
// extractTextFromImage("uploads/report.jpg").then(console.log);

// 🚀 3. ADVANCED OCR (Handwriting, Medicine Strips, Clean Layout)

// Use Document Text Detection (more accurate for medical reports).

// Node.js
// export async function extractMedicalDocument(path) {
//   const [result] = await client.documentTextDetection(path);

//   const fullText = result.fullTextAnnotation?.text || "";

//   const blocks = [];
//   result.fullTextAnnotation.pages.forEach(page => {
//     page.blocks.forEach(block => {
//       const text = block.paragraphs
//         .map(p => p.words.map(w => w.symbols.map(s => s.text).join("")).join(" "))
//         .join("\n");
//       blocks.push(text);
//     });
//   });

//   return {
//     fullText,
//     blocks,
//     pages: result.fullTextAnnotation.pages.length,
//   };
// }

