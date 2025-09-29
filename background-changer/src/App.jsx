import { useState } from "react";
import "./App.css";

function App() {
  console.log(process.env.REACT_APP_background-changer);
  const [color, setColor] = useState("#38bdf8"); // default background color

  const colors = [
    { name: "Sky Blue", value: "#38bdf8", textColor: "text-black" },
    { name: "Emerald", value: "#10b981", textColor: "text-white" },
    { name: "Amber", value: "#f59e0b", textColor: "text-black" },
    { name: "Rose", value: "#f43f5e", textColor: "text-white" },
    { name: "Indigo", value: "#6366f1", textColor: "text-white" },
    { name: "Violet", value: "#8b5cf6", textColor: "text-white" },
    { name: "Teal", value: "#14b8a6", textColor: "text-white" },
    { name: "Slate Gray", value: "#475569", textColor: "text-white" },
    { name: "White", value: "#ffffff", textColor: "text-black" },
    { name: "Black", value: "#000000", textColor: "text-white" },
  ];

  return (
    <div
      className="w-full h-screen flex items-center justify-center duration-300"
      style={{ backgroundColor: color }}
    >
      {/* Button Bar */}
      <div className="fixed bottom-6 inset-x-0 flex justify-center">
        <div className="flex flex-wrap justify-center gap-3 bg-white/20 backdrop-blur-md px-6 py-4 rounded-3xl shadow-xl border border-white/30">
          {colors.map((c) => (
            <button
              key={c.name}
              className="px-5 py-2 rounded-xl font-medium shadow-md transition-all duration-300 
                         hover:scale-110 hover:shadow-lg active:scale-95"
              style={{
                backgroundColor: c.value,
                color: c.textColor === "text-white" ? "#fff" : "#000",
              }}
              onClick={() => setColor(c.value)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;