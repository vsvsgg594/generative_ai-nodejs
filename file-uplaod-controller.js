import fs from "fs";
import XLSX from "xlsx";
export const uploadDocument=async(req,res)=>{
    try{
       if(!req.file){
        return res.status(400).json({ message: "No file uploaded!" });
       }
       const filepath = req.file.path;
       const ext = req.file.originalname.split(".").pop().toLowerCase();
       if (ext === "xlsx" || ext === "xls") {
      const workbook = XLSX.readFile(filepath);
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet);
       return res.status(200).json({
        message: "Excel parsed successfully",
        data: jsonData,
      });
    }
    if(ext==="pdf"){
    const dataBuffer = fs.readFileSync(filepath);
      const pdfData = await pdfParse(dataBuffer);
      return res.status(200).json({
        message: "PDF parsed successfully",
        data: pdfData.text,
      });
    }
    return res.status(400).json({ message: "Unsupported file format" });

    }catch(error){
        return res.status(500).json({ error: error.message });

    }
}