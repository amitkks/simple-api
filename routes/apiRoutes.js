import express from "express";
import {getMethod, postMethod, patchMethod, deleteMethod} from "../controllers/apiControllers.js"

const router = express.Router()

router.get("/", getMethod)

router.post("/", postMethod)

router.patch("/:id", patchMethod)

router.delete("/:id", deleteMethod)

export default router;