import React, { useRef, useState } from "react";

const VideoSection = () => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section className="relative w-full max-w-6xl mx-auto px-4">
      <video
        ref={videoRef}
        src="https://amzn-homans-testing.s3.ap-south-1.amazonaws.com/Homans-home-vids/Homans-home-video-1.mp4"
        poster="https://amzn-homans-testing.s3.ap-south-1.amazonaws.com/Reviews-videos/before-saira-thumb.png"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-auto rounded-lg md:rounded-2xl shadow-md"
      />

      {/* Mute / Unmute Button */}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="
          absolute bottom-4 left-4 z-20
          flex items-center gap-2
          rounded-full
          border-2 border-black
          bg-black px-3 py-2
          font-inter text-xs md:text-sm font-semibold
          text-white
          shadow-lg transition
          hover:bg-[#222]
        "
      >
        <img
          src={isMuted ? "/unmute.png" : "/mute.png"}
          alt={isMuted ? "Unmute" : "Mute"}
          className="h-4 w-4 md:h-5 md:w-5"
        />
        <span className="hidden md:inline">{isMuted ? "Unmute" : "Mute"}</span>
      </button>
    </section>
  );
};

export default VideoSection;
