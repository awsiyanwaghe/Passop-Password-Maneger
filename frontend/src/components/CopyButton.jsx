// CopyButton.jsx
import React, { useState } from "react";
import { Check, Copy } from "lucide-react"; // Optional: animated icons from lucide

const CopyButton = ({ textToCopy, className }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500); // Show checkmark for 1.5s
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`transition-all duration-300 ease-in-out ${className}`}
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className="text-green-600 w-5 h-5" />
      ) : (
        <Copy className="text-gray-700 w-5 h-5 hover:text-black" />
      )}
    </button>
  );
};

export default CopyButton;
