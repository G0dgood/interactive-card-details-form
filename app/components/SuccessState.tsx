"use client";

import Image from "next/image";

interface SuccessStateProps {
  onContinue: () => void;
}

export default function SuccessState({ onContinue }: SuccessStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
      <div className="mb-8 p-4 bg-primary-gradient rounded-full">
        <Image
          src="/images/icon-complete.svg"
          alt="Complete"
          width={80}
          height={80}
        />
      </div>
      <h2 className="text-3xl font-medium tracking-widest uppercase mb-4 text-purple-950">
        Thank you!
      </h2>
      <p className="text-gray-400 text-lg mb-10">
        We've added your card details
      </p>
      <button
        onClick={onContinue}
        className="btn-primary"
      >
        Continue
      </button>
    </div>
  );
}
