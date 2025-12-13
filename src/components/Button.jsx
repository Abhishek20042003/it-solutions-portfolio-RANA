import React from "react";

function Button({ btnClick, children, color, textColor }) {
  const handleClick = () => {
    btnClick((prev) => (prev === "dark" ? "light" : "dark"));
  };
  return (
    <div>
      <button
        onClick={handleClick}
        className={`px-5 py-2   text-${textColor ? textColor : "blue"}-100 bg-${
          color ? "color" : "blue"
        }-800 rounded-md hover:bg-${color ? "stone" : "blue"}-600 hover:text-${
          textColor ? textColor : "white"
        } transition outline-none focus:outline-none`}
      >
        {children}
      </button>
    </div>
  );
}

export default Button;
