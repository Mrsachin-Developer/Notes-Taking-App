import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import notesRoutes from "./routes/notes.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

app.use("/api/users", authRoutes); // all login ,signin,signup are here
app.use("/api/notes", notesRoutes); // all the operation are here
connectDB();
app.listen(PORT, () => {
  console.log(`Server started at ${PORT}`);
});
