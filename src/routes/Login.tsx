import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useLogin } from "@/hooks/useLogin";
import type { UseLoginArgs } from "@/interfaces/login";
import { useState } from "react";
import { Link } from "react-router-dom";

export const Login = () => {
  const [loginPayload, setLoginPayload] = useState<UseLoginArgs>({
    password: "",
    username: "",
  });
  const { mutate, isPending } = useLogin();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(loginPayload, {
      onSuccess: ({ data }) => {
        if (data) {
          localStorage.setItem("access", data.accessToken);
          localStorage.setItem("refresh", data.refreshToken);
        } else {
          console.error("Data not retrived");
        }
      },
    });
  };
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-sm">
        {/* Title */}
        <h1 className="mb-6 text-center text-2xl font-semibold">
          Login to your account
        </h1>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Username
            </label>
            <Input
              type="username"
              placeholder="user.123"
              className="w-full rounded-md border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              onChange={(e) =>
                setLoginPayload({ ...loginPayload, username: e.target.value })
              }
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Password
            </label>
            <Input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-md border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              onChange={(e) =>
                setLoginPayload({ ...loginPayload, password: e.target.value })
              }
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <Checkbox className="rounded border border-accent-foreground" />
              Remember me
            </label>

            <a href="#" className="text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700"
          >
            {isPending ? "Logging in..." : "Login"}
          </Button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="px-2 text-sm text-gray-500">OR</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Register */}
        <p className="text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};
