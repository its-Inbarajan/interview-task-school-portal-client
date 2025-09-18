import React, { type ChangeEvent } from "react";
import { Input } from "../../components/ui/input";
import Button from "../../components/ui/button";
import { Eye, EyeClosed } from "lucide-react";
import { Select } from "../../components/ui/select-input";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import type { userType } from "../../@types/type";
import { useAuth } from "../../context/auth-context";

export const SignIn = () => {
  const { setUser, loading, setLoading } = useAuth();
  const navigate = useNavigate();
  const [toggle, setTogglePassword] = React.useState<boolean>(false);
  const [showModal, setShowModal] = React.useState<boolean>(false);
  const [formData, setFormData] = React.useState<userType>({
    email: "",
    password: "",
    name: "",
    role: "",
  });

  const togglepassword = () => {
    setTogglePassword((preve) => !preve);
  };

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const navigator = (params: {
    token: string;
    role: "teacher" | "student";
    userId: string;
  }) => {
    localStorage.setItem("token", params.token);
    localStorage.setItem("user-role", params.role);
    localStorage.setItem("user-id", params.userId);
    if (params.role === "teacher") {
      navigate(`/dashboard/${params.userId}`);
    } else if (params.role === "student") {
      navigate(`/student/${params.userId}`);
    }
  };

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: "POST",
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();
      if (!response.ok) {
        if (result.response?.requiresSignup) {
          setShowModal(!showModal);
        }
        throw new Error(result.message);
      }

      const { token, role, userId } = result.response;
      navigator({ role, token, userId });
      setUser({ role, token, userId });
      toast.success(result.message);
    } catch (error: unknown) {
      if (error instanceof Error) toast.warning(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function signup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: "POST",
          body: JSON.stringify(formData),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      const { token, role, userId } = result.response;
      navigator({ role, token, userId });
      setUser({ role, token, userId });
      setShowModal(false);
    } catch (error: unknown) {
      if (error instanceof Error) toast.warning(error.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm bg-white rounded-lg p-6 shadow-lg">
        <div className="flex justify-center">
          <h1 className="font-semibold text-2xl dark:text-black text-white">
            Welcome To our school Portal.
          </h1>
        </div>
        <h2 className="text-center text-gray-700 text-sm font-medium mb-4">
          Please sign in to access your application.
        </h2>
        <form noValidate onSubmit={login}>
          <div className="mb-4">
            <label
              className="relative block text-sm text-gray-600 mb-1 after:content-['*'] after:ml-1 after:text-red-500"
              htmlFor="email"
            >
              Email
            </label>
            <Input
              type="text"
              id="email"
              name="email"
              className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700 focus:outline-none focus:ring focus:ring-blue-200"
              onChange={handleInputChange}
              value={formData.email}
              placeholder="Email"
            />
          </div>
          <div className="mb-4 relative">
            <label
              className="relative block text-sm text-gray-600 mb-1 after:content-['*'] after:ml-1 after:text-red-500"
              htmlFor="password"
            >
              Password
            </label>
            <div className="relative">
              <Input
                type={toggle ? "text" : "password"}
                id="password"
                name="password"
                className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700 focus:outline-none focus:ring focus:ring-blue-200"
                onChange={handleInputChange}
                value={formData.password}
                placeholder="Type your password"
              />
              <div className="absolute inset-y-0  z-0 top-0 right-1">
                <Button
                  onClick={togglepassword}
                  type="button"
                  className="bg-transparent p-2"
                >
                  {toggle ? (
                    <Eye className="size-5 text-gray-500" />
                  ) : (
                    <EyeClosed className="size-5 text-gray-500" />
                  )}
                </Button>
              </div>
            </div>
          </div>

          <Button
            type="submit"
            loading={loading}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring focus:ring-blue-300 hover:bg-transparent hover:ring-1 hover:ring-blue-600 transition-all duration-500 ease-in-out hover:text-blue-500"
          >
            Log in
          </Button>
        </form>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50  bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-lg font-semibold mb-4">Complete Signup</h2>
            <form noValidate onSubmit={signup}>
              <Input
                type="text"
                placeholder="Full Name"
                name="name"
                id="name"
                className="w-full border px-3 py-2 mb-3 rounded"
                value={formData.name}
                onChange={handleInputChange}
              />
              <Select
                className="w-full border px-3 py-2 capitalize mb-3 rounded"
                value={formData.role}
                name="role"
                id="role"
                onChange={handleInputChange}
              >
                <option value="" selected hidden>
                  --Choose Role--
                </option>
                {["teacher", "student"].map((item) => (
                  <option
                    key={item}
                    value={item}
                    className="font-sm font-semibold text-black capitalize"
                  >
                    {item}
                  </option>
                ))}
              </Select>

              <Button
                type="submit"
                disabled={loading}
                loading={loading}
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
              >
                Sign Up
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
