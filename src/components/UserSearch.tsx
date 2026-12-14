import { useState, type SubmitEvent } from "react";
import { FaGithubAlt } from "react-icons/fa6";

import { useQuery } from "@tanstack/react-query";

export default function UserSearch() {
  const [username, setUsername] = useState("");
  const [submittedUsername, setSubmittedUsername] = useState("");

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["users", submittedUsername],
    queryFn: async () => {
      const res = await fetch(
        `${import.meta.env.VITE_GITHUB_API_URL}/users/${submittedUsername}`,
      );

      if (!res.ok) throw new Error("User not found");

      const data = await res.json();
      console.log(data);
      return data;
    },
    enabled: !!submittedUsername,
    staleTime: 1000 * 60 * 10,
  });

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedUsername(username.toLowerCase().trim());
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

      {data && (
        <div className="user-card">
          <img src={data.avatar_url} alt={data.name} className="avatar" />
          <h2>{data.name || data.login}</h2>
          <p className="bio">{data.bio}</p>
          <a
            href={data.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-btn"
          >
            <FaGithubAlt /> View Github Profile
          </a>
        </div>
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
