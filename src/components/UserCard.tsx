import { FaGithubAlt } from "react-icons/fa6";

import type { GithubUser } from "../types";

export default function UserCard({ user }: { user: GithubUser }) {
  return (
    <div className="user-card">
      <img
        src={user.avatar_url}
        alt={user.name}
        className="avatar"
        loading="lazy"
      />

      <h2>{user.name || user.login}</h2>

      <p className="bio">{user.bio}</p>

      <a
        href={user.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="profile-btn"
      >
        <FaGithubAlt /> View Github Profile
      </a>
    </div>
  );
}
