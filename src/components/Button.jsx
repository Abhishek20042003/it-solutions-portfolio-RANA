import React from "react";

function Button({ children }) {
  return (
    <div>
      <button
        className="px-5 py-2 border  text-blue-100  bg-blue-700
               rounded-md hover:bg-blue-600 hover:text-white transition"
      >
        {children}
      </button>
    </div>
  );
}

export default Button;
