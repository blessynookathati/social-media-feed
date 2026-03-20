import { useState } from "react";
import useUIStore from "../store/uiStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost } from "../api/client";
import { compressImage } from "../utils/imageCompression";
import toast from "react-hot-toast";

export default function CreatePostModal() {
  const { isCreateModalOpen, closeCreateModal } = useUIStore();
  const queryClient = useQueryClient();

  const [caption, setCaption] = useState("");
  const [preview, setPreview] = useState("");
  const [compressedFile, setCompressedFile] = useState(null);

  const mutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Post created successfully");
      closeCreateModal();
      setCaption("");
      setPreview("");
      setCompressedFile(null);
    }
  });

  if (!isCreateModalOpen) return null;

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const compressed = await compressImage(file);
    setCompressedFile(compressed);

    const previewUrl = URL.createObjectURL(compressed);
    setPreview(previewUrl);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    mutation.mutate({
      userId: 1,
      caption,
      imageUrl: preview || "https://picsum.photos/seed/newpost/600/400",
      likes: 0,
      isLiked: false
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
        <h2 className="text-xl font-bold mb-4">Create Post</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption..."
            className="w-full border rounded-lg p-3"
            rows="4"
            required
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full"
          />

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-full h-64 object-cover rounded-lg"
            />
          )}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={closeCreateModal}
              className="px-4 py-2 rounded-lg bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white"
            >
              {mutation.isPending ? "Posting..." : "Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}