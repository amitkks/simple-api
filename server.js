import express from "express";
import dotenv from "dotenv";

import apiRoutes from "./routes/apiRoutes.js"

dotenv.config()

const PORT = process.env.PORT || 8000
const app = express()

app.use("/api/test", apiRoutes)

app.listen(PORT, () => {
    console.log("Server started on PORT: ", PORT)
})