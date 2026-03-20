export default function PostSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow p-4 animate-pulse mb-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
        <div className="w-32 h-4 bg-gray-300 rounded"></div>
      </div>
      <div className="w-full h-72 bg-gray-300 rounded-lg mb-4"></div>
      <div className="w-3/4 h-4 bg-gray-300 rounded mb-2"></div>
      <div className="w-1/4 h-4 bg-gray-300 rounded"></div>
    </div>
  );
}