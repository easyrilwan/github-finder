export const fetchGithubUser = async (username: string) => {
  const res = await fetch(
    `${import.meta.env.VITE_GITHUB_API_URL}/users/${username}`,
  );

  if (!res.ok) throw new Error("User not found");

  const data = await res.json();
  console.log(data);

  return data;
};

export const searchGithubUser = async (query: string) => {
  const res = await fetch(
    `${import.meta.env.VITE_GITHUB_API_URL}/search/users?q=${query}`,
  );

  if (!res.ok) throw new Error("User not found");

  const data = await res.json();
  console.log(data);

  return data.items;
};

// if (!res.ok) {
//   console.error("GitHub API Error:", {
//     status: res.status,
//     message: data.message,
//     remaining: res.headers.get("x-ratelimit-remaining"),
//     reset: res.headers.get("x-ratelimit-reset"),
//   });

//   throw new Error(data.message || "Failed to fetch GitHub user");
// }
