"use client";
import React from "react";
import Image from "next/image";

interface InputFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  icon?: string;
  error?: string;
  toggleIcon?: { visible: boolean; onToggle: () => void };
}

export const InputField: React.FC<InputFieldProps> = ({ label, name, value, onChange, placeholder, type = "text", icon, error, toggleIcon }) => {
  const borderClass = error ? "border-red-500" : "border-gray-300";
  const placeholderClass = error ? "placeholder-red-400" : "placeholder-gray-400";

  return (
    <div>
      <p className={error ? "text-red-600 font-medium" : ""}>{label}</p>
      <div className={`border ${borderClass} rounded-full p-3 px-6 gap-2 w-full mt-1 flex items-center transition-all duration-200`}>
        {icon && <Image src={icon} alt={`${label} Icon`} width={20} height={20} className="inline-block mr-2" />}
        <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} className={`w-full focus:outline-none bg-transparent ${placeholderClass}`}/>
        {toggleIcon && <Image onClick={toggleIcon.onToggle} src={toggleIcon.visible ? "/icon/visible-icon.svg" : "/icon/not-visible-icon.svg"} alt="Toggle Password" width={20} height={20} className="cursor-pointer ml-2" />}
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};
