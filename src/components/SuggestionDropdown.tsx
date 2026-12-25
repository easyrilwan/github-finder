import type { GithubUser } from "../types";

type SuggestionDropdownProps = {
  suggestions: GithubUser[];
  show: boolean;
  onSelect: (username: string) => void;
};

export default function SuggestionDropdown({
  suggestions,
  show,
  onSelect,
}: SuggestionDropdownProps) {
  if (!show || suggestions.length === 0) return;

  return (
    <ul className="suggestions">
      {suggestions.slice(0, 5).map((user: GithubUser) => (
        <li key={user.login} onClick={() => onSelect(user.login)}>
          <img
            src={user.avatar_url}
            alt={user.login}
            className="avatar-xs"
            loading="lazy"
          />
          {user.login}
        </li>
      ))}
    </ul>
  );
}
