import React, { useRef, useEffect } from 'react';
import { Footer } from '../Footer';

interface CtaVideoShowcaseProps {
  isActive: boolean;
  children: React.ReactNode;
}

export const CtaVideoShowcase: React.FC<CtaVideoShowcaseProps> = ({
  isActive,
  children
}) => {
  const videoRef = useRef<HTMLVideoElement>(null!);

  useEffect(() => {
    const playVideo = () => {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
    };

    if (isActive) {
      playVideo();
    }

    window.addEventListener('touchstart', playVideo, { once: true });
    return () => {
      window.removeEventListener('touchstart', playVideo);
    };
  }, [isActive]);

  return (
    <div className="relative w-full min-h-[100vh] bg-[#07080A] overflow-visible flex flex-col justify-between pt-12 sm:pt-20 pb-0">
      
      {/* Top Smooth Fade-To-Black Gradient Transition */}
      <div className="absolute -top-36 sm:-top-56 left-0 right-0 h-48 sm:h-64 bg-gradient-to-b from-transparent via-[#07080A]/80 to-[#07080A] pointer-events-none z-10" />

      {/* 1. Black Fade-In & Fade-Out Looping Background Video */}
      <div
        className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-1000 ease-in-out z-0 ${
          isActive ? 'opacity-80' : 'opacity-0'
        }`}
      >
        <video
          ref={videoRef}
          src="/bg/tresle8 cta bg video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => videoRef.current?.play().catch(() => {})}
          className="w-full h-full object-cover filter brightness-90 contrast-110"
        />

        {/* Dark Fade Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07080A] via-black/40 to-[#07080A]" />
        <div className="absolute inset-0 bg-[#07080A]/30 backdrop-blur-[1px]" />
        {/* Bottom Dark Fade-Out Mask */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#07080A] to-transparent pointer-events-none" />
      </div>

      {/* 2. Centered Contact Form Modal Popup Over Video */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-3 sm:px-8 flex justify-center mb-8 sm:mb-12">
        {children}
      </div>

      {/* 3. Integrated Footer Bar Attached Directly to CTA Section */}
      <Footer />

    </div>
  );
};
