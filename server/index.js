import express from "express"
import dotenv from "dotenv"
import connectDb from "./db/connectDb.js";
import authRoute from "./routes/authRoute.js"
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

const PORT = process.env.PORT

// middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

// api endpoints
app.use("/api/v1/auth", authRoute);

app.get("/", (req, res) => {
    console.log(`Hello server!`)
});

app.listen(PORT, () => {
    connectDb();
    console.log(`Server is running on port http://localhost:${PORT}`)
});