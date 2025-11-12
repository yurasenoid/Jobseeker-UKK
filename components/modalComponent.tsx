"use client";
import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface ModalProps {
  isOpen: boolean;
  type: "success" | "error";
  title: string;
  message: string;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  type,
  title,
  message,
  onClose,
}) => {
  const isSuccess = type === "success";
  const icon = isSuccess ? "/icon/success-icon.svg" : "/icon/decline-icon.svg";
  const color = isSuccess ? "blue" : "red";
  const accent = isSuccess ? "text-green-800" : "text-red-800";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-2xl shadow-2xl w-96 p-6 flex flex-col items-center text-center border border-gray-100"
          >
            {/* Icon */}
            <div className={`flex items-center justify-center w-16 h-16 rounded-full mb-4`}>
              <Image src={icon} alt={type} width={242} height={242} />
            </div>

            <h2 className={`text-3xl font-semibold text-blue-900 ${accent}`}>{title}</h2>
            <p className="text-gray-600 mt-2 text-sm leading-relaxed">{message}</p>

            <button onClick={onClose} className={`mt-5 w-full py-2.5 rounded-full text-white font-medium transition-all ${isSuccess ? "bg-green-700 hover:bg-green-800" : "bg-red-700 hover:bg-red-800"}`}
>
              Tutup
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
