import react from "react";
import Navbar from "./Navbar";
import bgvideo from "../assets/bgvideo.mp4";
import {Link} from "react-router-dom"

const LandingPage = () => {
  return (
    <div id="home" className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full  h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src={bgvideo}
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute w-full h-screen inset-0 sm:rounded-full sm:blur-[1px] bg-gradient-radial from-white/50 via-white/20 to-transparent ">
      <img src="/handicraft-image/bgimage1.png" alt="" className="w-full h-full"/>
      </div>
      


      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
          Discover Tribal Heritage of Jharkhand
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl">
          Explore the untouched beauty, vibrant folk arts, and cultural richness
          of Jharkhand's tribal heartland.
        </p>
        <button className="mt-6 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-xl hover:bg-yellow-500 transition">
          Explore Now
        </button>
      </div>
      
    </div>
  );
};

export default LandingPage;