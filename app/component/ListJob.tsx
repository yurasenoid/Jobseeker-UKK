import React from "react";
import { jobs } from "../data/ListJob";

export default function ListJob() {
    return (
        <div className="">
            <div className="mx-[128px] my-[32px] bg-white h-fit px-[48px] py-[32px] rounded-[32px] gap-[4px]">
                <div className="">
                    <div className="">
                        <div className=" text-[16px] text-blue-500 px-[12px] py-[8px] bg-blue-100 w-fit rounded-full">Kategori</div>
                    </div>
                    <div className="flex flwx-row gap-[24px]">
                        <div className="text-[34px] font-medium text-gray-950 min-w-fit">Jelajahi Peluang dengan Katergori!</div>
                        <div className="w-auto text-[16px] text-gray-400 text-right">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse ullamcorper nibh sit amet.</div>
                        <a
                            href="#"
                            className="px-[28px] py-[12px] text-[16px] bg-orange-100 rounded-full text-orange-500 hover:bg-orange-200 border border-orange-500 transition-all duration-150 min-w-fit    "
                        >
                            Temukan Kategori Lainnya
                        </a>
                    </div>
                </div>
                <div className=""></div>
            </div>
        </div>
    );
}