import { Link } from "react-router-dom";

export default function Avatar({ user }) {
  if (!user) return null;

  return (
    <Link to={`/profile/${user.id}`} className="flex items-center gap-3">
      <img
        src={user.avatarUrl}
        alt={user.username}
        className="w-10 h-10 rounded-full object-cover"
      />
      <span className="font-semibold">{user.username}</span>
    </Link>
  );
}