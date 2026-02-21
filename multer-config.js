import multer from "multer";
import path from "path";

const storage = multer.diskStorage(
    {
        destination:(req,file,cb)=>cb(null,"uploads"),
        filename:(req,file,cb)=>{
             const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
             cb(null,unique + path.extname(file.originalname))
        }
    }
)

export const uploadExcel=multer(
    {
        storage,
        fileFilter:(req,file,cb)=>{
            if(!file.originalname.match(/\.(XLSX|xlsx|xls|pdf)$/)){
                return cb(new Error("Only Excel files are allowed!") , false);
            }
            return cb(null,true)
        }
    }
) 