"use client";

import { useState } from "react";
import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";

export function PlaceholdersAndVanishInputDemo() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const placeholders = [
    "A landing page for CookIO, an AI cooking recipe site.",
    "Create a dashboard for project management with real-time collaboration.",
    "Design a mobile app interface for fitness tracking.",
    "Build an e-commerce store for handmade crafts.",
    "Develop a portfolio website for a photographer.",
    "Make a blog platform with modern design and SEO optimization.",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("submitted");
    setIsSubmitted(true);
  };
  return (
    <div className={`min-h-screen flex flex-col px-4 ${isSubmitted ? 'justify-end pb-8' : 'justify-center items-center'}`}>
      {!isSubmitted && (
        <h2 className="mb-4 sm:mb-8 text-xl sm:text-4xl dark:text-white text-black">
          Ask MagicPro
        </h2>
      )}
      <PlaceholdersAndVanishInput
        placeholders={placeholders}
        onChange={handleChange}
        onSubmit={onSubmit}
      />
    </div>
  );
}
