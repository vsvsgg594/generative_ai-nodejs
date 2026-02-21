import 'dotenv/config';
import express from "express";
import cors from "cors";
import aiRoutes from "./routes.js";
import fileRouter from "./file-uplaod-router.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/user-query",aiRoutes);
app.use("/api/file",fileRouter);

app.listen(5000, () => console.log("Server running on port 5000"));
