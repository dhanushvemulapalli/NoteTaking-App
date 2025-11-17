export const getAllNotes =(req, res) => {
    //get
    res.status(200).send("you got 30 notes");
};

export const createNote =(req, res) => {
    //add
    res.status(201).json("note created successfully");
};

export const updateNote =(req, res) => {
    //update
    res.status(200).json("note updated successfully");
};   

export const deleteNote =(req, res) => {
    //remove
    res.status(200).json("note deleted successfully");  
}

export default {
    getAllNotes,
    createNote,
    updateNote,
    deleteNote
}