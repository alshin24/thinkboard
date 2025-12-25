import { PenSquare, Trash2Icon } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/utils";
import instance from "../utils/axios";
import toast from "react-hot-toast";

function NoteCard({ note, setNotes }) {
  const handleDelete = async (e, id) => {
    e.preventDefault();
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await instance.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note._id!== id)) // remove note from state
      toast.success("Note deleted successfully");
    } catch (error) {
      console.log("error in delete note", error);
      toast.error("Error deleting note");
    }
  };
  return (
    <Link
      to={`/note/${note._id}`}
      className="block bg-base-200 p-4 rounded-lg shadow hover:shadow-lg transition-shadow"
    >
      <div className="card-body ">
        <h2 className="font-bold text-lg ">{note.title}</h2>
        <p className="opacity-80 mt-2">{note.content}</p>
        <div className="card-actions justify-between items-center mt-4">
          <span className="text-sm text-base-content">
            {formatDate(new Date(note.createdAt))}
          </span>
          <div className="flex items-center gap-1 ">
            <PenSquare className="size-4" />
            <button
              className="btn btn-ghost btn-xs text-error"
              onClick={(e) => handleDelete(e, note._id)}
            >
              <Trash2Icon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default NoteCard;
