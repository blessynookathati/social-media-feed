export default function LikeButton({ isLiked, likes, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-lg font-medium ${
        isLiked ? "bg-red-500 text-white" : "bg-gray-200 text-gray-800"
      }`}
    >
      {isLiked ? "Unlike" : "Like"} ({likes})
    </button>
  );
}