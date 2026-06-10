import React, { useState } from 'react';
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const AuthInput = ({ value, onChange, label, placeholder, type }) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div>
      <label className='text-[13px] text-slate-800'>
        {label}
      </label>

      <div className='input-box flex items-center'>
        <input 
          type={
            type === "password"
              ? (showPassword ? "text" : "password")
              : type
          }
          placeholder={placeholder}
          className='w-full bg-transparent outline-none'
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />

        {/* Toggle icon only for password */}
        {type === "password" && (
          showPassword ? (
            <FaRegEyeSlash
              size={20}
              className='text-primary cursor-pointer'
              onClick={toggleShowPassword}
            />
          ) : (
            <FaRegEye
              size={20}
              className='text-slate-400 cursor-pointer'
              onClick={toggleShowPassword}
            />
          )
        )}
      </div>
    </div>
  );
};

export default AuthInput;