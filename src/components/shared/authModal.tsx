"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";

export default function AuthModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 relative">

        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-semibold text-center mb-4">Welcome to Tripto</h2>

        <input
          type="email"
          placeholder="Email address"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 mb-4">
          Continue
        </button>

        <div className="text-center text-gray-400 my-2">or</div>

        <div className="flex flex-col gap-2">
          <button className="border border-gray-300 rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-50">
            <Image src="/assets/images/google.png" alt="Google" width={20} height={20} />
            Continue with Google
          </button>
          <button className="border border-gray-300 rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-50">
            <Image src="/assets/images/github.png" alt="Apple" width={20} height={20} />
            Continue with Github
          </button>

        </div>
      </div>
    </div>
  );
}
