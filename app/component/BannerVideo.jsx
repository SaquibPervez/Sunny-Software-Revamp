'use client'
import React from 'react';

const VideoBanner = () => {
  return (
    <div className="max-w-6xl relative w-full h-[550px] overflow-hidden mx-auto my-26 rounded-4xl">
      <video
        src="/banner-video.mp4"
        autoPlay
        muted
        loop
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default VideoBanner;