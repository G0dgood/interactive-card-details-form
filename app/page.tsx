"use client";

import { useState } from "react";
import CardDisplay from "./components/CardDisplay";
import CardForm from "./components/CardForm";
import SuccessState from "./components/SuccessState";

const INITIAL_DATA = {
  name: "",
  number: "",
  mm: "",
  yy: "",
  cvc: "",
};

export default function Home() {
  const [cardData, setCardData] = useState(INITIAL_DATA);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleUpdate = (data: Partial<typeof cardData>) => {
    setCardData((prev) => ({ ...prev, ...data }));
  };

  const handleReset = () => {
    setCardData(INITIAL_DATA);
    setIsSubmitted(false);
  };

  return (
    <main className="min-h-screen flex flex-col sm:flex-row bg-white overflow-x-hidden">
      {/* Left/Top Background Section */}
      <section className="relative w-full h-[240px] sm:w-[35%] sm:h-screen bg-[url('/images/bg-main-mobile.png')] sm:bg-[url('/images/bg-main-desktop.png')] bg-cover bg-no-repeat transition-all duration-500">
        <div className="absolute inset-0 flex items-center justify-center sm:justify-start px-6 sm:pl-[20%] z-20">
          <CardDisplay data={cardData} />
        </div>
      </section>

      {/* Right/Bottom Form Section */}
      <section className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 mt-20 sm:mt-0 transition-opacity duration-500">
        {!isSubmitted ? (
          <CardForm
            initialData={cardData}
            onUpdate={handleUpdate}
            onSubmit={() => setIsSubmitted(true)}
          />
        ) : (
          <SuccessState onContinue={handleReset} />
        )}
      </section>
    </main>
  );
}
