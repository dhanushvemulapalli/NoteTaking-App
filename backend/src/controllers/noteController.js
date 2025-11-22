import Note from "../models/Note.js";


export async function getAllNotes(_, res)
{
    //get
    try {
        const notes = await Note.find().sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error fetching notes:", error);
        res.status(500).json({ message: error.message });
    }
};


export async function createNote(req, res){
    //add
    try{
        const { title, content } = req.body;
        console.log("Creating note with title:", title);

        const newNote = new Note({
            title,
            content
        });

        await newNote.save();
        res.status(201).json("  note created successfully");
    }
    catch(error){
        console.error("Error creating note:", error);
        res.status(500).json({ message: error.message });
    }
};


export async function updateNote (req, res) {
    //update
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        const updatedNote = await Note.findByIdAndUpdate(id, { title, content },
            { new: true }
        );

        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json("note updated successfully");
    } catch (error) {
        console.error("Error updating note:", error);
        res.status(500).json({ message: error.message });
    }
};   


export const deleteNote =(req, res) => {
    //remove
    // 
    
    try {
        const { id } = req.params;
        const deletedNote = Note.findByIdAndDelete(id);
        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
    } catch (error) {
        console.error("Error deleting note:", error);
        res.status(500).json({ message: error.message });
    }

    res.status(200).json("note deleted successfully");  
}

export async function getNodebyID(req, res)
{
    //get
    try {
        const { id } = req.params;
        const note = await Note.findById(id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(note);
    } catch (error) {
        console.error("Error fetching note by ID:", error);
        res.status(500).json({ message: error.message });
    }
};


export default {
    getAllNotes,
    createNote,
    updateNote,
    deleteNote,
    getNodebyID
}