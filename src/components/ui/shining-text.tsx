"use client" 

import * as React from "react"
import { motion } from "motion/react";
 
export function ShiningText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <motion.span
      className={`inline-block bg-[linear-gradient(110deg,#93c5fd,35%,#fff,50%,#93c5fd,75%,#93c5fd)] bg-[length:200%_100%] bg-clip-text text-transparent ${className}`}
      initial={{ backgroundPosition: "200% 0" }}
      animate={{ backgroundPosition: "-200% 0" }}
      transition={{
        repeat: Infinity,
        duration: 2,
        ease: "linear",
      }}
    >
      {text}
    </motion.span>
  );
}
