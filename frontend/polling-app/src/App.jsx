import LoginForm from "./pages/Auth/LoginForm";
import SignUpForm from "./pages/Auth/SignUpForm";
import Home from "./pages/Dashboard/Home";
import CreatePoll from "./pages/Dashboard/CreatePoll";
import MyPolls from "./pages/Dashboard/MyPolls";
import VotedPolls from "./pages/Dashboard/VotedPolls";
import Bookmarks from "./pages/Dashboard/Bookmarks";
import UserProvider from "./context/UserContext";
import {Toaster} from "react-hot-toast"

import { Routes, Route, Navigate } from "react-router-dom";
const App = () => {
  return (
    <UserProvider>
      <Routes>
        <Route path="/" element={<Root />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/signUp" element={<SignUpForm />} />
        <Route path="/dashboard" element={<Home />} />
        <Route path="/create-poll" element={<CreatePoll />} />
        <Route path="/my-polls" element={<MyPolls />} />
        <Route path="/voted-polls" element={<VotedPolls />} />
        <Route path="/bookmarked-polls" element={<Bookmarks />} />
      </Routes>

      <Toaster 
      toastOptions={{
        className:"",
        style:{
          fontSize:'13px'
        }
      }}
      />
    </UserProvider>
  );
};

export default App;

const Root = () => {
  const isAuthenticated = !!localStorage.getItem("token");

  return isAuthenticated ? (
    <Navigate to="/dashboard" />
  ) : (
    <Navigate to="/login" />
  );
};