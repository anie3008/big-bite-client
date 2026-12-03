import { authClient } from "../auth-client";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getUserById = async (id: string) => {  const { data } = await authClient.getSession();

  const token = data?.session?.token;

  const res = await fetch(`${BASE_URL}/users/${id}`,
    {
       headers: {
        Authorization: `Bearer ${token}`,
      },
     }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch vendor");
  }

  return res.json();
};

export const getPremiumUserById = async (id: string) => {
  const res = await fetch(`${BASE_URL}/users/${id}/premium`);
  return res.json();
};

export const getAllUsers = async () => {
  const res = await fetch(`${BASE_URL}/users`);

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
};