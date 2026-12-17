import { useEffect, useState, type SubmitEvent } from "react";
import { useDebounce } from "use-debounce";

import { useQuery } from "@tanstack/react-query";

import { fetchGithubUser, searchGithubUser } from "../api/github";
import type { GithubUser } from "../types";
import RecentSearches from "./RecentSearches";
import UserCard from "./UserCard";

export default function UserSearch() {
  const [username, setUsername] = useState("");

  const [submittedUsername, setSubmittedUsername] = useState("");

  const [recentUsers, setRecentUsers] = useState<string[]>(() => {
    const stored = localStorage.getItem("recentUsers");
    return stored ? JSON.parse(stored) : [];
  });

  const [debouncedUsername] = useDebounce(username, 300);
  const [showSuggestion, setShowSuggestions] = useState(false);

  // Query To Fetch Specific User
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["users", submittedUsername],
    queryFn: () => fetchGithubUser(submittedUsername),
    // queryFn: ({ queryKey }) => {
    //   const [, submittedUsername] = queryKey;
    //   return fetchGithubUser(submittedUsername);
    // },
    enabled: !!submittedUsername,
    staleTime: 1000 * 60 * 5,
  });

  // Query To Fetch Suggestions For User Search
  const { data: suggestions } = useQuery({
    queryKey: ["github-user-suggestions", debouncedUsername],
    queryFn: () => searchGithubUser(debouncedUsername),
    // queryFn: ({ queryKey }) => {
    //   const [, submittedUsername] = queryKey;
    //   return fetchGithubUser(submittedUsername);
    // },
    enabled: debouncedUsername.length > 1,
  });

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;
    setSubmittedUsername(trimmed);
    setUsername("");

    setRecentUsers((prev) => {
      const updated = [trimmed, ...prev.filter((u) => u !== trimmed)];
      return updated.slice(0, 5);
    });
  };

  useEffect(() => {
    localStorage.setItem("recentUsers", JSON.stringify(recentUsers));
  }, [recentUsers]);

  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        <div className="dropdown-wrapper">
          <input
            type="text"
            name=""
            id=""
            placeholder="Enter Github Username"
            value={username}
            onChange={(e) => {
              const val = e.target.value;
              setUsername(val);
              setShowSuggestions(val.trim().length > 1);
            }}
          />

          {showSuggestion && suggestions?.length > 0 && (
            <ul className="suggestions">
              {suggestions.slice(0, 5).map((user: GithubUser) => (
                <li key={user.login}>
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
          )}
        </div>

        <button type="submit">Search</button>
      </form>

      {isLoading && <p className="status">Loading...</p>}

      {isError && <p className="status error">{error.message}</p>}

      {data && <UserCard user={data} />}

      {recentUsers.length > 0 && (
        <RecentSearches
          users={recentUsers}
          onSelect={(username) => {
            setUsername(username);
            setSubmittedUsername(username);
          }}
        />
      )}
    </>
  );
}

// console.log("Status:", res.status);
// console.log("Rate limit:", res.headers.get("x-ratelimit-limit"));
// console.log("Remaining:", res.headers.get("x-ratelimit-remaining"));
// console.log("Reset:", res.headers.get("x-ratelimit-reset"));
// console.log("Response:", data);

// if (!res.ok) throw new Error(data.message || "Something is wrong");
// return data;
