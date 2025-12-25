import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import instance from "../utils/axios";

function CreatePage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      await instance.post("/notes", {
        title,
        content,
      });
      toast.success("Note created");
      navigate("/");
    } catch (error) {
      if (error.response.status === 429) {
        toast.error("Too many requests. Please try again later", {
          duration: 5000,
          icon: "🕒",
        });
      } else {
        toast.error("failed to create note");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm opacity-70 hover:opacity-100 mb-4"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back
        </Link>

        <div className="bg-base-100 rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-6">Create New Note</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Title</label>
              <input
                type="text"
                className="input input-bordered w-full"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Content</label>
              <textarea
                className="textarea textarea-bordered w-full h-32 resize-none"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="btn btn-primary px-6"
                disabled={loading}
              >
                {loading ? "Creating..." : "Create"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreatePage;
