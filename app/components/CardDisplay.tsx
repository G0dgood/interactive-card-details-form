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
    const formatted = parts.join(" ");
    return formatted.padEnd(19, "0").substring(0, 19);
  };

  return (
    <div className="relative w-full max-w-[343px] sm:max-w-none h-auto flex flex-col items-center sm:items-start">
      {/* Cards container: Column on desktop, Column-reverse on mobile to match design stacking */}
      <div className="relative flex flex-col-reverse sm:flex-col items-start w-full sm:w-[540px] gap-0 sm:gap-8">

        {/* Front Card - Positioned relative to container */}
        <div className="relative z-20 mt-[-65px] sm:mt-0 transition-all duration-500 drop-shadow-2xl self-start sm:self-auto">
          <div className="relative w-[286px] h-[157px] sm:w-[447px] sm:h-[245px]">
            <Image
              src="/images/bg-card-front.png"
              alt="Card Front"
              fill
              className="object-contain"
              priority
            />

            {/* Card Logo */}
            <div className="absolute top-[12%] left-[8%] w-[54px] h-[30px] sm:w-[84px] sm:h-[47px]">
              <Image
                src="/images/card-logo.svg"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>

            {/* Card Details */}
            <div className="absolute bottom-[12%] left-[8%] right-[8%] text-white">
              <p className="text-[18px] sm:text-[28px] tracking-[2.2px] sm:tracking-[4px] mb-3 sm:mb-8 font-medium whitespace-nowrap">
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

        {/* Back Card - Shifted right on mobile, Shifted right on desktop */}
        <div className="relative z-10 transition-all duration-500 drop-shadow-xl self-end sm:self-auto sm:ml-24">
          <div className="relative w-[286px] h-[157px] sm:w-[447px] sm:h-[245px]">
            <Image
              src="/images/bg-card-back.png"
              alt="Card Back"
              fill
              className="object-contain"
              priority
            />
            <span className="absolute top-[44%] right-[11%] text-white text-[9px] sm:text-[14px] tracking-widest font-medium">
              {data.cvc || "000"}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
