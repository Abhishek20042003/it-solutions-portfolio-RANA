import React from "react";

function Button({ btnClick, children }) {
  const handleClick = () => {
    btnClick((prev) => (prev === "dark" ? "light" : "dark"));
  };
  return (
    <div>
      <button
        onClick={handleClick}
        className="px-5 py-2   text-blue-100 bg-blue-800
               rounded-md hover:bg-blue-600 hover:text-white transition outline-none focus:outline-none"
      >
        {children}
      </button>
    </div>
  );
}

export default Button;
