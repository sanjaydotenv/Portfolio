import React, { useState } from "react";
import Marque from "../components/Marque";
import ScrollTrigger from "gsap/ScrollTrigger";
import Reviews from "../components/Reviews";

const TestinomialsPage = () => {
  const [activeBtn, setActiveBtn] = useState("Reviews");
  const toggleBtn = [
    { name: "Reviews", id: "Reviews" },
    { name: "Projects", id: "Projects" },
  ];

  const handleToggle = (id) => {
    setActiveBtn(id);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });
  };
  return (
    <div className="h-screen relative">
      <div className="h-full w-full p-5">
        <div id="top" className="h-30 w-full">
          <div className="flex w-full items-center justify-center h-28">
            <div className="toggle w-fit rounded-full border">
              {toggleBtn.map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => handleToggle(btn.id)}
                  className={`rounded-full px-6 py-2 text-xl sm:px-8 sm:text-2xl md:px-10 md:text-3xl lg:text-4xl ${
                    activeBtn === btn.id ? "bg-[#fc6d263d]" : ""
                  }`}
                >
                  {btn.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {activeBtn === "Reviews" ? (
          <div className=" h-[73%] w-full">
            <Reviews />
          </div>
        ) : (
          <div className="bg-red-100 h-[73%] w-full"></div>
        )}
      </div>

      <div className="absolute bottom-0">
        <Marque />
      </div>
    </div>
  );
};

export default TestinomialsPage;
