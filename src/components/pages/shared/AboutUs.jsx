import React, { useEffect, useState } from "react";
import { animate } from "framer-motion";
import BlogPage from "../BlogPage";

const BANNER_2 =
  "https://ocsolutions.co.in/html/jobportal/new/images/about-us/Second-banner.png";
const TEAM_MEMBERS = [
  {
    name: "Belinda",
    role: "Food Rescue Lead",
    image: "https://i.ibb.co.com/0jHFcn70/Hasbi-Islam.jpg",
  },
  {
    name: "Cristian",
    role: " Chirity Management",
    image: "https://i.ibb.co.com/TNhJnN3/Eti.jpg",
  },
  {
    name: "Robert",
    role: "Operations Head",
    image: "https://i.ibb.co.com/GQ8YTGJ6/admin3.jpg",
  },
  {
    name: "Tony Teo",
    role: "Partnership Coordinator",
    image: "https://i.ibb.co.com/CpPQFVzG/admin2.jpg",
  },
 
 ];

const ACCENT_YELLOW = "#ca8a04"; // Tailwind yellow-600

// Dynamically load Font Awesome
const loadFontAwesome = () => {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href =
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
  document.head.appendChild(link);
};

const FeatureCard = ({ title, desc, icon }) => (
  <div
    className={`rounded-3xl p-8 text-center border bg-white border-black/10 cursor-pointer transform transition-all duration-300 hover:bg-yellow-600 hover:scale-105`}
  >
    <div className="mb-6 flex justify-center items-center w-20 h-20 rounded-full bg-gray-100">
      <i
        className={`${icon} text-3xl transition-transform duration-300`}
        style={{ color: ACCENT_YELLOW }}
      ></i>
    </div>
    <h3 className="text-xl font-semibold text-black">{title}</h3>
    <p className="mt-3 leading-relaxed text-gray-700">{desc}</p>
    {/* <button
      className="mt-6 inline-block text-sm font-medium underline underline-offset-4 text-black hover:text-yellow-600"
      type="button"
    >
      Read More
    </button> */}
  </div>
);

// Stat
const Stat = ({ value, label, icon }) => {
  const [count, setCount] = useState(0);

  const parseValue = (val) => {
    if (val.includes("K")) return parseInt(val) * 1000;
    if (val.includes("M")) return parseInt(val) * 1000000;
    return parseInt(val);
  };

  const endValue = parseValue(value);

  const formatValue = (num) => {
    if (num >= 1000000) return Math.floor(num / 1000000) + "M";
    if (num >= 1000) return Math.floor(num / 1000) + "K";
    return num;
  };

  useEffect(() => {
    const controls = animate(0, endValue, {
      duration: 4,
      onUpdate: (v) => setCount(Math.floor(v)),
    });
    return () => controls.stop();
  }, [endValue]);

  return (
    <div className="text-center text-black">
      <div className="flex justify-center items-center w-16 h-16 mx-auto mb-4 rounded-full ">
        <i className={`${icon} text-2xl`} style={{ color: ACCENT_YELLOW }}></i>
      </div>
      <h3 className="text-2xl font-bold">
        {formatValue(count)}+
      </h3>
      <p className="text-gray-700">{label}</p>
    </div>
  );
};

export default function AboutUs() {
  const [showMore, setShowMore] = useState(false);
  useEffect(() => {
    loadFontAwesome();
  }, []);

  return (
    <main className="bg-gray-50 text-black leading-relaxed">
      {/* ===================== PROJECT OVERVIEW ===================== */}
      <section className="container mx-auto px-4 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Visual */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                className="absolute -left-6 top-0 h-[99%] w-[70%] rounded-[32px]"
                style={{ backgroundColor: ACCENT_YELLOW }}
              />
              <div className="relative rounded-[32px] overflow-hidden border border-black/10 shadow-lg">
                <img
                  src={BANNER_2}
                  alt="Food Waste Project visual"
                  className="w-[80%] h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="lg:col-span-7">
            <h2 className="text-[34px] sm:text-[40px] font-extrabold leading-tight">
              <span className="text-black/90">Project </span>
              <span style={{ color: ACCENT_YELLOW }}>Overview</span>
            </h2>

            <div className="mt-6 space-y-6 text-gray-700">
              <p>
                Our Food Waste Reduction Platform connects restaurants, charities, 
                and individuals to minimize food waste and help communities in need. 
                Every meal saved means fewer resources wasted and more people fed.
              </p>

              {!showMore ? (
                <p>
                  By working together, we can build a sustainable food-sharing 
                  ecosystem where excess food goes to charities instead of landfills.
                  <span className="mx-2">........</span>
                  <button
                    onClick={() => setShowMore(true)}
                    className="underline underline-offset-4 text-black hover:text-yellow-600"
                  >
                    Read More
                  </button>
                </p>
              ) : (
                <>
                  <p>
                    Our mission is to reduce hunger, support local communities, and 
                    protect the environment by lowering greenhouse gas emissions 
                    caused by food waste.
                  </p>
                  <p>
                    Join us in creating a world where no good food goes to waste.
                    <button
                      onClick={() => setShowMore(false)}
                      className="underline underline-offset-4 text-black hover:text-yellow-600 ml-2"
                    >
                      Read less
                    </button>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US ===================== */}
      <section className="container mx-auto px-4 pb-8 pt-2">
        <h2 className="text-center text-[34px] sm:text-[40px] font-extrabold">
          <span className="text-black/90">Why Choose </span>
          <span style={{ color: ACCENT_YELLOW }}>Us ?</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon="fa fa-hand-holding-heart"
            title="Community Impact"
            desc="We help feed families and communities with food that would otherwise go to waste."
          />
          <FeatureCard
            icon="fa fa-leaf"
            title="Sustainability"
            desc="Reducing waste lowers environmental damage and helps fight climate change."
          />
          <FeatureCard
            icon="fa fa-users"
            title="Collaboration"
            desc="We connect restaurants, charities, and donors to create a food-sharing network."
          />
          <FeatureCard
            icon="fa fa-globe"
            title="Global Vision"
            desc="Our mission is to scale food waste reduction efforts for a sustainable future."
          />
        </div>
      </section>

      {/* ===================== COUNTERS ===================== */}
      <section className="container mx-auto px-4 py-14 ">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <Stat value="800K +" label="Meals Saved" icon="fa fa-utensils" />
          <Stat value="600K +" label="Families Supported" icon="fa fa-people-carry" />
          <Stat value="10K +" label="Daily Donations" icon="fa fa-handshake" />
          <Stat value="200K +" label="Verified Partners" icon="fa fa-building" />
        </div>
      </section>

      {/* ===================== MEET OUR TEAM ===================== */}
      <section className="container mx-auto px-4 pb-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[34px] sm:text-[40px] font-extrabold">
            <span className="text-black/90">Meet Our </span>
            <span style={{ color: ACCENT_YELLOW }}>Team</span>
          </h2>
          <p className="mt-2 text-gray-700">
            The passionate people working to reduce food waste and fight hunger.
          </p>
        </div>

       <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-x-1 gap-y-10 place-items-center">
      {TEAM_MEMBERS.map((member, i) => (
        <div key={i} className="text-center">
          <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden shadow hover:shadow-[0_0_30px_rgba(202,138,4,0.6)] transition-shadow duration-300">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div
            className="mt-4 text-[17px] font-semibold"
            style={{ color: "#CA8A04" }} // same as ACCENT_YELLOW
          >
            {member.name}
          </div>
          <div className="text-sm text-gray-700">{member.role}</div>
        </div>
      ))}
    </div>
      </section>
     
    </main>
  );
}
