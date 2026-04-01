"use client";

import Image from "next/image";

interface CardData {
  name: string;
  number: string;
  mm: string;
  yy: string;
  cvc: string;
}

export default function CardDisplay({ data }: { data: CardData }) {
  const formatNumber = (num: string) => {
    const defaultNum = "0000 0000 0000 0000";
    if (!num) return defaultNum;
    const cleaned = num.replace(/\s/g, "");
    const parts = cleaned.match(/.{1,4}/g);
    if (!parts) return defaultNum;
    return parts.join(" ").padEnd(19, "0").substring(0, 19);
  };

  return (
    <div className="relative w-full max-w-[447px] h-[245px] sm:h-[450px] sm:max-w-none">
      {/* Background for Mobile */}
      <div className="absolute top-0 left-0 w-full h-[240px] sm:hidden bg-[url('/images/bg-main-mobile.png')] bg-cover bg-no-repeat" />
      
      {/* Background for Desktop (handled in parent usually, but setting context here) */}
      
      <div className="relative flex flex-col-reverse sm:flex-col gap-[-40px] sm:gap-8 p-6 sm:p-0 items-center sm:items-start justify-center h-full sm:justify-start">
        
        {/* Back Card */}
        <div className="relative self-end sm:self-auto sm:ml-24 -mt-16 sm:mt-0 transition-transform duration-500 ease-out">
          <div className="relative w-[286px] h-[157px] sm:w-[447px] sm:h-[245px] drop-shadow-2xl">
            <Image
              src="/images/bg-card-back.png"
              alt="Card Back"
              fill
              className="object-contain"
            />
            <span className="absolute top-[44%] right-[12%] text-white text-[9px] sm:text-[14px] tracking-widest font-medium">
              {data.cvc || "000"}
            </span>
          </div>
        </div>

        {/* Front Card */}
        <div className="relative self-start sm:self-auto z-10 -ml-4 sm:ml-0 transition-transform duration-500 ease-out">
          <div className="relative w-[286px] h-[157px] sm:w-[447px] sm:h-[245px] drop-shadow-2xl">
            <Image
              src="/images/bg-card-front.png"
              alt="Card Front"
              fill
              className="object-contain"
            />
            
            {/* Card Logo */}
            <div className="absolute top-[10%] left-[8%] w-10 h-6 sm:w-20 sm:h-12">
              <Image
                src="/images/card-logo.svg"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>

            {/* Card Details */}
            <div className="absolute bottom-[10%] left-[8%] right-[8%] text-white">
              <p className="text-[18px] sm:text-[28px] tracking-[2px] sm:tracking-[4px] mb-4 sm:mb-6">
                {formatNumber(data.number)}
              </p>
              <div className="flex justify-between items-center text-[9px] sm:text-[14px] uppercase tracking-widest font-medium">
                <span className="truncate max-w-[70%]">{data.name || "Jane Appleseed"}</span>
                <span>
                  {data.mm || "00"}/{data.yy || "00"}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
