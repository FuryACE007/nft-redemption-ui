"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export const PartyAnimation = () => {
  useEffect(() => {
    // First burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#9333ea", "#3b82f6", "#06b6d4", "#10b981"],
    });

    // Second burst after delay
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#f59e0b", "#ef4444", "#8b5cf6"],
      });
    }, 200);

    // Third burst
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#06b6d4", "#10b981", "#f59e0b"],
      });
    }, 400);

    // Final shower
    setTimeout(() => {
      confetti({
        particleCount: 200,
        startVelocity: 30,
        gravity: 0.5,
        spread: 360,
        ticks: 60,
        origin: { x: 0.5, y: 0.4 },
        colors: [
          "#9333ea",
          "#3b82f6",
          "#06b6d4",
          "#10b981",
          "#f59e0b",
          "#ef4444",
        ],
      });
    }, 600);
  }, []);

  return null;
};
