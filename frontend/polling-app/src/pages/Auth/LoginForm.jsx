import React, { useState, useContext } from 'react';
import AuthLayout from '../../components/layout/AuthLayout';
import { Link, useNavigate } from 'react-router-dom';
import AuthInput from '../../components/input/AuthInput';
import { validateEmail } from '../../utils/helper';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../context/UserContext';

const LoginForm = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email");
      return;
    }

    if (!password) {
      setError("Password is required");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password
      });

      const { token, user } = res.data;

      if (token && user) {
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      } else {
        setError("Invalid server response");
      }

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full md:w-[70%] h-full flex flex-col justify-center">

        {/* Header */}
        <div className="mb-6">
          <h3 className="text-2xl font-semibold text-black">
            Welcome Back
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Enter your details to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">

          <AuthInput
            value={email}
            onChange={setEmail}
            label="Email Address"
            placeholder="john@example.com"
            type="email"
          />

          <AuthInput
            value={password}
            onChange={setPassword}
            label="Password"
            placeholder="Minimum 8 characters"
            type="password"
          />

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-sm text-slate-700 mt-3 text-center">
            Don&apos;t have an account?{" "}
            <Link
              className="font-medium text-primary hover:underline"
              to="/signup"
            >
              Sign Up
            </Link>
          </p>

        </form>
      </div>
    </AuthLayout>
  );
};

export default LoginForm;