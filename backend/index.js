import express from "express";
import cors from "cors";
import uploadRoutes from "./routes/uploadRoutes.js";

const app = express();


//middlewars
app.use(express.json());
app.use(cors({
    origin:["https://sendix.vercel.app/", "https://sendix-parthibs-projects-f789a0b3.vercel.app"]
}));

app.use('/api',uploadRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server is running at port: ${PORT}`));