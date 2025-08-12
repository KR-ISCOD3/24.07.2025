import React from "react";
import MySwiper from "./utils/MySwiper";

const events = [
  { date: "May 28", text: "A Cambodian soldier was killed during a brief exchange of fire in the Mom Bei area. Preah Vihear Border area in Cambodian territory." },
  { date: "Early June", text: "Cambodia attempted peaceful negotiations, but was met with refusal and non-cooperation from Thailand." },
  { date: "June 12-22", text: "Cambodia halts imports from Thailand in response to Thailand’s threat to block fuel, internet, and electricity, as well as its unilateral closure of the border with Cambodia." },
  { date: "June 15", text: "Cambodia formally submits ICJ application, seeking legal solution to Thai border violations." },
  { date: "June 19", text: "Leaked phone call from Thai PM to Hun Sen sparks outrage, destabilizing Thai politics." },
  { date: "July 1", text: "The Thai PM has been suspended, highlighting Thailand’s internal instability." },
  { date: "July 16", text: "Thai soldiers step on a landmine in the old disputed area for the first time and blame Cambodia for the act, while Cambodia denies the accusation." },
  { date: "July 23", text: "5 Thai soldiers stepped on a landmine in another old disputed area for the second time, and Thailand immediately expelled the Cambodian ambassador in an emotional reaction and recalled their ambassador from Phnom Penh." },
  { date: "July 23-24", text: "The 2nd Army General shut down borders and blocked visitors from both sides from entering Ta Muen Thom Temple. Thailand opened fire first, igniting an aggressive conflict." },
  { date: "Early morning of July 24", text: "Thailand launched a deliberate and unlawful military attack on Cambodia, and this act of aggression constitutes a serious violation of Cambodia’s sovereignty and territorial integrity." },
  { date: "July 25-26", text: "Thailand continued to launch attacks into various areas of Cambodian territory, notably causing extensive damage to the Preah Vihear temple, destroying the pagoda, and displacing civilians." },
  { date: "July 27", text: "Despite the US President Donald Trump’s efforts to mediate for a ceasefire (on July 26), the Thai military has continued launching additional attacks into Cambodian territory." }
];

function About() {
  return (
    <div id="stance" className="w-full py-16 mt-10">
       <h1 data-aos="fade-down" className="text-2xl lg:text-5xl font-medium mb-5 text-center text-white">
        The <span className="text-red-500">Stance</span> of Cambodia 
      </h1>
      <div className="lg:w-[50%] mx-auto relative">
        {/* Vertical Line */}
        <div data-aos="fade-down" className="absolute left-1/2 transform -translate-x-1/2 w-px bg-white h-full"></div>

        {events.map((event, index) => (
          <div
            data-aos="zoom-in"
            key={index}
            className={`flex mb-5 ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            <div
              className={`w-[55%] md:w-1/2 p-4 text-white ${
                index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
              }`}
            >
              <h3 className="text-xl font-bold mb-2">{event.date}</h3>
              <p className="text-sm lg:text-xl leading-relaxed">{event.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* swiper-slide */}
        <div className="mt-6">
            <h1 data-aos="fade-up" className="text-center text-3xl md:text-5xl font-extrabold text-white tracking-wide uppercase drop-shadow-lg">
              # Image-Capture by{" "}
              <strong data-aos="fade-down" data-aos-delay="300" className="text-amber-400 underline decoration-2 decoration-amber-400/70 hover:decoration-amber-400 transition-all duration-300">
                B.ReanThort
              </strong>{" "}
              #
            </h1>
            <MySwiper/>
        </div>
      {/* swiper-slide */}
    </div>
  );
}

export default About;
