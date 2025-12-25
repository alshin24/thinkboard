import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RateLimitedUI from "../components/RateLimited";
import toast from "react-hot-toast";
import NoteCard from "../components/NoteCard";
import instance from "../utils/axios";
import NotesNotFound from "../components/NotesNotFound";

function HomePage() {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await instance.get("/notes");
        setNotes(response.data);
        setIsRateLimited(false);
      } catch (error) {
        console.error("Error fetching notes:", error);

        if (error.response) {
          if (error.response.status === 429) {
            setIsRateLimited(true);
            toast.error("Too many requests. Please wait a moment 🚦");
          } else {
            toast.error("Server error. Please try again later.");
          }
        } else {
          toast.error("Cannot connect to server 🚫");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  return (
    <div data-theme="forest" className="min-h-screen bg-base-100 text-base-content">
      <Navbar />

      {isRateLimited && <RateLimitedUI />}

      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && (
          <div className="text-center text-primary py-10">
            Loading notes...
          </div>
        )}

        {notes.length === 0 && !isRateLimited && <NotesNotFound/>}

        {!loading && notes.length === 0 && !isRateLimited && (
          <p className="text-center opacity-70">No notes found.</p>
        )}

        {notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map(note => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
