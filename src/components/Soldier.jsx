import React from "react";
import SoldierGallery from "./utils/SoldierGallery";

function Soldier() {
  const images = [
    { src: "image/s1.png", name: "Image 1" },
    { src: "image/s2.png", name: "Image 2" },
    { src: "image/s3.png", name: "Image 3" },
    { src: "image/s4.png", name: "Image 4" },
    { src: "image/s5.png", name: "Image 5" },
  ];

  return (
    <div id="soldies" className="w-[95%] lg:w-[75%] px-1 mt-20 mx-auto">
      <div data-aos="fade-down" className="text-center lg:w-[50%] mx-auto">
        <h2 className="text-2xl md:text-4xl font-semibold text-white mb-4 tracking-wide drop-shadow-md">
          Honoring the <span className="text-red-500">Fallen Hero 🕊️</span>
        </h2>
        <p className="text-lg md:text-xl mb-6 leading-relaxed text-white">
          A brave soldier stood firm to defend his homeland with unwavering courage
          and honor. Though he gave his life in sacrifice, his spirit will forever
          guard the land he loved.
        </p>
      </div>

      <SoldierGallery/>

      <div className="flex flex-wrap mt-30 items-center">
        <div data-aos="fade-up" className="w-full lg:w-1/2 p-0 text-white rounded-lg md:pr-10 mb-10 lg:mb-0">
          <h1 className="text-2xl md:text-3xl font-bold mb-4">When the Ceasefire Started</h1>
          <p className="text-lg leading-relaxed">
            Thailand violated the ceasefire agreement 
            by arresting 20 Cambodian soldiers and 
            shooting two others, whose conditions 
            remain unknown. This was allegedly done 
            under the pretense of inviting them to 
            shake hands and take group photos. 
            Such actions breach the Kuala Lumpur 
            ceasefire agreement and violate international 
            law, specifically the 1949 Geneva Conventions 
            on the treatment of prisoners of war (POWs). 
            Cambodia must gather evidence to hold Thailand 
            accountable for committing war crimes.
          </p>
        </div>
        <div data-aos="fade-up" data-aos-delay="200" className="w-full lg:w-1/2 p-0 text-white rounded-lg overflow-hidden">
          <img src="image/just.png" alt="" className="w-full h-full"/> 
        </div>
      </div>

    </div>
  );
}

export default Soldier;
