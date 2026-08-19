import { useEffect, useState } from "react";

/**
 * Animated checkmark component displayed on successful payment
 * Uses SVG stroke animation for a smooth reveal effect
 */
const SuccessCheckmark = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer glow ring */}
      <div 
        className={`absolute w-20 h-20 rounded-full bg-success/10 transition-all duration-700 ${
          isVisible ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      />
      
      {/* Main circle with gradient */}
      <div 
        className={`relative w-16 h-16 rounded-full gradient-success flex items-center justify-center shadow-qr transition-all duration-500 ${
          isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
        }`}
      >
        {/* Checkmark SVG */}
        <svg
          className="w-8 h-8"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 13l4 4L19 7"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-all duration-500 delay-300 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
            style={{
              strokeDasharray: 24,
              strokeDashoffset: isVisible ? 0 : 24,
              transition: "stroke-dashoffset 0.5s ease-out 0.3s, opacity 0.3s ease-out 0.3s",
            }}
          />
        </svg>
      </div>
    </div>
  );
};

export default SuccessCheckmark;
