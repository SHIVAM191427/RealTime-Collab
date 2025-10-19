import Note from "../models/Note.js";

// Create note
export const createNote = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    if (!title) {
      res.status(400);
      return next(new Error("Title is required"));
    }

    const note = await Note.create({
      title,
      content: content || "",
      owner: req.user._id
    });

    res.status(201).json(note);
  } catch (err) {
    next(err);
  }
};

// Get all notes for logged-in user
export const getNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({
      $or: [
        { owner: req.user._id },
        { collaborators: req.user._id }
      ]
    }).sort({ updatedAt: -1 });

    res.json(notes);
  } catch (err) {
    next(err);
  }
};

// Update note
export const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      res.status(404);
      return next(new Error("Note not found"));
    }

    // check ownership or collaborator
    const isOwner = note.owner.toString() === req.user._id.toString();
    const isCollaborator = note.collaborators?.some(id => id.toString() === req.user._id.toString());

    if (!isOwner && !isCollaborator) {
      res.status(403);
      return next(new Error("Not authorized to edit this note"));
    }

    note.title = req.body.title ?? note.title;
    note.content = req.body.content ?? note.content;
    if (typeof req.body.pinned !== "undefined") note.pinned = req.body.pinned;
    if (req.body.collaborators) note.collaborators = req.body.collaborators;

    const updated = await note.save();
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// Delete note
export const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      res.status(404);
      return next(new Error("Note not found"));
    }

    if (note.owner.toString() !== req.user._id.toString()) {
      res.status(403);
      return next(new Error("Only owner can delete the note"));
    }

    await note.deleteOne();
    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    next(err);
  }
};
