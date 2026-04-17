import * as React from "react";





export default function Hero() {
    return (
        <section className="max-w-[1400px] mx-auto px-6 lg:px-[96px] py-16 lg:py-[120px] flex flex-col items-center gap-6">

            <h1 className="font-newsreader 
            text-[32px] sm:text-[40px] md:text-[52px] lg:text-[64px] 
            leading-[120%] tracking-[-2%] text-black text-center 
            max-w-[90%] lg:max-w-[1020px]">
            
            We’re farmers, purveyors, and eaters of organically grown food.
            
            </h1>
  
        <button className="bg-[#426B1F] 
          h-[48px] lg:h-[64px] 
          px-6 lg:px-8 
          text-white rounded-[8px] font-bold 
          flex items-center justify-center 
          text-sm lg:text-base">
          
             Browse our shop
        
        </button>
  
      </section>
    );
  }