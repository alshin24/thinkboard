import Note from "../models/Notes.js";

export async function getAllNotes(req, res) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 }); // newest first/yang terbaru diatas
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error GetAllNotes Controller:", error);
    res.status(404).json({ message: "Internal Server Error" });
  }
}

export async function getSingleNote(req, res) {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(note);
  } catch (error) {}
}

export async function createNote(req, res) {
  try {
    const { title, content } = req.body;

    const newNote = new Note({
      title: title,
      content: content,
    });
    await newNote.save();
    if (!newNote) {
      return res.status(400).json({ message: "Failed to create note" });
    }
    res.status(201).json({ message: "Note created successfully" });
  } catch (error) {
    console.error("Error CreateNote Controller:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function updateNote(req, res) {
  try {
    const { title, content } = req.body; // req body untuk update di raw
    const updateNote = await Note.findByIdAndUpdate(req.params.id, {
      title,
      content,
    });
    if (!updateNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note updated successfully" });
  } catch (error) {
    console.error("Error UpdateNote Controller:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function deleteNote(req, res) {
  try {
    const deleteNote = await Note.findByIdAndDelete(req.params.id); // req params untuk delete di url
    if (!deleteNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error("Error DeleteNote Controller:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
