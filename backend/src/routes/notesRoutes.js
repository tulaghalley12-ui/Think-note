import express from "express"
// const express = require("express")
import { createNote, getAllNote, updateNote, deleteNote} from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNote);
router.post("/", createNote)
router.put("/:id", updateNote)
router.delete("/:id", deleteNote)

export default router;

// app.get("/api/notes", (req, res) => {
//     res.status(200).send("get 20 note");
// })

// app.post("/api/notes", (req, res) => {
//     res.status(201).json({message:"post created successfully!"})
// })

// // http://localhost:5001/api/notes/12

// app.put("/api/notes/:id", (req,res) => {
//     res.status(200).json({message:"Post updated successfully!"})
// })

// app.delete("/api/notes/:id", (req, res) => {
//     res.status(200).json({message:"Post deleted successfully!"})
// })