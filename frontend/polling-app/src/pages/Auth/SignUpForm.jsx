import React, { useState, useContext } from "react";
import AuthLayout from "../../components/layout/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import ProfilePhotoSelector from "../../components/input/ProfilePhotoSelector";
import AuthInput from "../../components/input/AuthInput";
import { validateEmail } from "../../utils/helper";
import { UserContext } from "../../context/UserContext";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import uploadImage from "../../utils/uploadImage";

const SignUpForm = () => {
  const [profilePic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!fullName) return setError("Please enter full name");
    if (!username) return setError("Please enter username");
    if (!validateEmail(email)) return setError("Please enter valid email");
    if (!password) return setError("Please enter password");

    setError("");
    setLoading(true);

    try {
      let profileImageUrl = "";

      if (profilePic) {
        const imgUploadRes = await uploadImage(profilePic);
        profileImageUrl = imgUploadRes?.imageUrl || "";
      }

      const res = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullName,
        username,
        email,
        password,
        profileImageUrl,
      });

      const { token, user } = res.data;

      if (token) {
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-2xl mx-auto flex flex-col justify-center mt-6">

        {/* Header */}
        <h3 className="text-2xl font-semibold text-slate-800">
          Create Account
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          Join and start creating polls instantly
        </p>

        {/* Form Card */}
        <form
          onSubmit={handleSignUp}
          className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
        >

          {/* Profile */}
          <ProfilePhotoSelector
            image={profilePic}
            setImage={setProfilePic}
          />

          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
            <AuthInput
              value={fullName}
              onChange={setFullName}
              label="Full Name"
              placeholder="John Doe"
              type="text"
            />

            <AuthInput
              value={email}
              onChange={setEmail}
              label="Email Address"
              placeholder="john@example.com"
              type="text"
            />

            <AuthInput
              value={username}
              onChange={setUsername}
              label="Username"
              placeholder="john123"
              type="text"
            />

            <AuthInput
              value={password}
              onChange={setPassword}
              label="Password"
              placeholder="Min 8 characters"
              type="password"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-500 text-xs mt-4">
              {error}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary mt-6"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

          {/* Footer */}
          <p className="text-xs text-slate-600 mt-4">
            Already have an account?{" "}
            <Link
              className="font-medium text-[var(--color-primary)] underline"
              to="/login"
            >
              Login
            </Link>
          </p>

        </form>
      </div>
    </AuthLayout>
  );
};

export default SignUpForm;