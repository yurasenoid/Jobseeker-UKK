'use client';

import SearchBar from "./searchBar";
import React from "react"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import Image from "next/image";

export default function HeroSection() {
    const animation = { duration: 30000, easing: (t: number) => t }

    const [sliderRef] = useKeenSlider({
        loop: true,
        renderMode: "performance",
        drag: false,
        slides: {
            perView: 8,
            spacing: 16,
        },
        created(s) {
            s.moveToIdx(5, true, animation)
        },
        updated(s) {
            s.moveToIdx(s.track.details.abs + 5, true, animation)
        },
        animationEnded(s) {
            s.moveToIdx(s.track.details.abs + 5, true, animation)
        },
    })


    return (
        <div className="w-full px-48 py-15 pt-38 flex justify-center gap-10 flex-col">
            <div className="flex flex-col gap-5">
                <p className="text-7xl text-blue-700 font-display uppercase text-center">Saatnya Mulai Bangun Karirmu!</p>
                <p className="text-center text-[16px] text-gray-500 mb-4">Temukan peluang luar biasa dari perusahaan-perusahaan terkemuka dan ambil langkah berikutnya dalam perjalanan karier Anda.</p>
                <SearchBar />
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-center text-[16px] text-gray-500 mb-4">Lebih Dari 90% Pelamar di Sini Diterima di Perusahaan Ini</p>
                <div className="">
                    <div className="py-[32px]">
                        <div ref={sliderRef} className="keen-slider">
                            <div className="keen-slider__slide number-slide1 w-[70px] p-6">
                                <Image src="/slider-logo/logo-1.png" alt="" width={320} height={320} />
                            </div>
                            <div className="keen-slider__slide number-slide2 w-[70px] p-6">
                                <Image src="/slider-logo/logo-2.png" alt="" width={320} height={320} />
                            </div>
                            <div className="keen-slider__slide number-slide2 w-[70px] p-6">
                                <Image src="/slider-logo/logo-3.png" alt="" width={320} height={320} />
                            </div>
                            <div className="keen-slider__slide number-slide2 w-[70px] p-6">
                                <Image src="/slider-logo/logo-4.png" alt="" width={320} height={320} />
                            </div>
                            <div className="keen-slider__slide number-slide2 w-[70px] p-6">
                                <Image src="/slider-logo/logo-5.png" alt="" width={320} height={320} />
                            </div>
                            <div className="keen-slider__slide number-slide2 w-[70px] p-6">
                                <Image src="/slider-logo/logo-6.png" alt="" width={320} height={320} />
                            </div>
                            <div className="keen-slider__slide number-slide2 w-[70px] p-6">
                                <Image src="/slider-logo/logo-7.png" alt="" width={320} height={320} />
                            </div>
                            <div className="keen-slider__slide number-slide2 w-[70px] p-6">
                                <Image src="/slider-logo/logo-8.png" alt="" width={320} height={320} />
                            </div>
                            <div className="keen-slider__slide number-slide2 w-[70px] p-6">
                                <Image src="/slider-logo/logo-9.png" alt="" width={320} height={320} />
                            </div>
                            <div className="keen-slider__slide number-slide2 w-[70px] p-6">
                                <Image src="/slider-logo/logo-10.png" alt="" width={320} height={320} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


// 'use client';

// import SearchBar from "../app/components/landingpage/searchBar";
// import React from "react"
// import { useKeenSlider } from "keen-slider/react"
// import "keen-slider/keen-slider.min.css"
// import Image from "next/image";
// import Navbar from "./components/landingpage/navbar-public";

// export default function HomePage() {
//   const animation = { duration: 30000, easing: (t: number) => t }

//   const [sliderRef] = useKeenSlider({
//     loop: true,
//     renderMode: "performance",
//     drag: false,
//     slides: {
//       perView: 8,
//       spacing: 16,
//     },
//     created(s) {
//       s.moveToIdx(5, true, animation)
//     },
//     updated(s) {
//       s.moveToIdx(s.track.details.abs + 5, true, animation)
//     },
//     animationEnded(s) {
//       s.moveToIdx(s.track.details.abs + 5, true, animation)
//     },
//   })
//   return (
//     <main className="min-h-screen bg-white">
//       <Navbar />
//       <div className="w-full px-48 py-15 pt-38 flex justify-center gap-10 flex-col">
//         <div className="flex flex-col gap-5">
//           <p className="text-7xl text-blue-700 font-display uppercase text-center">Saatnya Mulai Bangun Karirmu!</p>
//           <p className="text-center text-[16px] text-gray-500 mb-4">Temukan peluang luar biasa dari perusahaan-perusahaan terkemuka dan ambil langkah berikutnya dalam perjalanan karier Anda.</p>
//           <SearchBar />
//         </div>
//         <div className="flex flex-col gap-2">
//           <p className="text-center text-[16px] text-gray-500 mb-4">Lebih Dari 90% Pelamar di Sini Diterima di Perusahaan Ini</p>
//           <div className="">
//             <div className="py-[32px]">
//               <div ref={sliderRef} className="keen-slider">
//                 <div className="keen-slider__slide number-slide1 w-[70px] p-6">
//                   <Image src="/slider-logo/logo-1.png" alt="" width={320} height={320} />
//                 </div>
//                 <div className="keen-slider__slide number-slide2 w-[70px] p-6">
//                   <Image src="/slider-logo/logo-2.png" alt="" width={320} height={320} />
//                 </div>
//                 <div className="keen-slider__slide number-slide2 w-[70px] p-6">
//                   <Image src="/slider-logo/logo-3.png" alt="" width={320} height={320} />
//                 </div>
//                 <div className="keen-slider__slide number-slide2 w-[70px] p-6">
//                   <Image src="/slider-logo/logo-4.png" alt="" width={320} height={320} />
//                 </div>
//                 <div className="keen-slider__slide number-slide2 w-[70px] p-6">
//                   <Image src="/slider-logo/logo-5.png" alt="" width={320} height={320} />
//                 </div>
//                 <div className="keen-slider__slide number-slide2 w-[70px] p-6">
//                   <Image src="/slider-logo/logo-6.png" alt="" width={320} height={320} />
//                 </div>
//                 <div className="keen-slider__slide number-slide2 w-[70px] p-6">
//                   <Image src="/slider-logo/logo-7.png" alt="" width={320} height={320} />
//                 </div>
//                 <div className="keen-slider__slide number-slide2 w-[70px] p-6">
//                   <Image src="/slider-logo/logo-8.png" alt="" width={320} height={320} />
//                 </div>
//                 <div className="keen-slider__slide number-slide2 w-[70px] p-6">
//                   <Image src="/slider-logo/logo-9.png" alt="" width={320} height={320} />
//                 </div>
//                 <div className="keen-slider__slide number-slide2 w-[70px] p-6">
//                   <Image src="/slider-logo/logo-10.png" alt="" width={320} height={320} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }
