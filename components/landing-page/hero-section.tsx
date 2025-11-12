'use client';

import SearchBar from "../../app/component/landingpage/searchBar";
import React from "react"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import Image from "next/image";
import Link from "next/link";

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
                <p className="text-7xl text-blue-800 font-display uppercase text-center">Saatnya Mulai <br /> Bangun Karirmu!</p>
                <p className="text-center text-base text-gray-500 mb-4">Temukan peluang luar biasa dari perusahaan-perusahaan terkemuka dan ambil langkah berikutnya <br /> dalam perjalanan karier Anda.</p>
                
                <div className="flex gap-3 items-center flex justify-center">
                    <Link href="/auth/login" className="py-3 px-6 bg-blue-600 text-white rounded-full text-base hover:bg-blue-700 transition-all duration-150">
                        Masuk
                    </Link>
                    <Link href="/auth/register/societies" className="py-3 px-6 bg-blue-100 text-blue-700 rounded-full text-base hover:bg-blue-200 transition-all duration-150">
                        Daftar
                    </Link>
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-center text-base text-gray-500 mb-4">Lebih Dari 90% Pelamar di Sini Diterima di Perusahaan Ini</p>
                <div className="">
                    <div className="py-6">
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
