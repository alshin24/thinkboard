import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import instance from "../utils/axios";
import toast from "react-hot-toast";
import {
  LoaderIcon,
  ArrowLeftIcon,
  Trash2Icon,
  SaveIcon,
} from "lucide-react";

function NotePage() {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await instance.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch note");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  const handleSave = async () => {
    if (!note) return;

    const title = note.title.trim();
    const content = note.content.trim();

    if (!title || !content) {
      toast.error("Title and content cannot be empty");
      return;
    }

    const confirmSave = window.confirm(
      "Are you sure you want to save changes to this note?"
    );
    if (!confirmSave) return;

    try {
      setSaving(true);
      await instance.put(`/notes/${id}`, {
        title,
        content,
      });
      toast.success("Note saved successfully");
      setNote({ ...note, title, content });
    } catch (error) {
      console.error(error);
      toast.error("Failed to save note");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?\nThis action cannot be undone."
    );
    if (!confirmDelete) return;

    try {
      setSaving(true);
      await instance.delete(`/notes/${id}`);
      toast.success("Note deleted");
      navigate("/");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete note");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10 text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-10">
        <div className="max-w-3xl mx-auto space-y-6">
          <Link to="/" className="btn btn-ghost w-fit gap-2">
            <ArrowLeftIcon className="h-5 w-5" />
            Back to Notes
          </Link>

          <div className="card bg-base-100 shadow-xl">
            <div className="card-body space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-base-content/70">
                  Title
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full text-xl font-bold"
                  placeholder="Enter note title"
                  value={note.title}
                  onChange={(e) =>
                    setNote({ ...note, title: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-base-content/70">
                  Content
                </label>
                <textarea
                  className="textarea textarea-bordered w-full min-h-40 leading-relaxed resize-y"
                  placeholder="Write your note here..."
                  value={note.content}
                  onChange={(e) =>
                    setNote({ ...note, content: e.target.value })
                  }
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={handleDelete}
                  disabled={saving}
                  className="btn btn-error btn-outline gap-2"
                >
                  <Trash2Icon className="h-5 w-5" />
                  Delete
                </button>

                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="btn btn-primary gap-2"
                >
                  {saving ? (
                    <LoaderIcon className="animate-spin h-5 w-5" />
                  ) : (
                    <SaveIcon className="h-5 w-5" />
                  )}
                  Save Changes
                </button>
              </div>
            </div>
          </div>

          <p className="text-xs text-base-content/40 text-center">
            Changes are not saved automatically.
          </p>
        </div>
      </div>
    </div>
  );
}

export default NotePage;
