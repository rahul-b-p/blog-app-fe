import React from "react";

export const Footer = () => {
  return (
    <footer className="mt-auto border-t bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Blog App. All rights reserved.
      </div>
    </footer>
  );
};
