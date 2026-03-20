import Feed from "../components/Feed";
import CreatePostModal from "../components/CreatePostModal";
import useUIStore from "../store/uiStore";

export default function HomePage() {
  const { openCreateModal } = useUIStore();

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button
          onClick={openCreateModal}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Create Post
        </button>
      </div>

      <Feed />
      <CreatePostModal />
    </div>
  );
}