import { toast } from "sonner";

export async function login(params: { email: string; password: string }) {
  try {
    const response = await fetch(`/api/auth/login`, {
      method: "POST",
      body: JSON.stringify(params),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message);
    }

    console.log(result);
  } catch (error) {
    if (error instanceof Error) toast.error(error.message);
  }
}

export async function signup(params: {
  name: string;
  email: string;
  password: string;
  role: "teacher" | "student";
}) {
  try {
    const response = await fetch(`/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(params),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message);
    }

    console.log(result);
  } catch (error: unknown) {
    if (error instanceof Error) toast.error(error.message);
  }
}
