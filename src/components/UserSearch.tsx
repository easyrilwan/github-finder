import { useEffect, useState, type SubmitEvent } from "react";

import { useQuery } from "@tanstack/react-query";

import { fetchGithubUser } from "../api/github";
import RecentSearches from "./RecentSearches";
import UserCard from "./UserCard";

export default function UserSearch() {
  const [username, setUsername] = useState("");

  const [submittedUsername, setSubmittedUsername] = useState("");

  const [recentUsers, setRecentUsers] = useState<string[]>(() => {
    const stored = localStorage.getItem("recentUsers");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("recentUsers", JSON.stringify(recentUsers));
  }, [recentUsers]);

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

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;
    setSubmittedUsername(trimmed);

    setRecentUsers((prev) => {
      const updated = [trimmed, ...prev.filter((u) => u !== trimmed)];
      return updated.slice(0, 5);
    });
  };

  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name=""
          id=""
          placeholder="Enter Github Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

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
