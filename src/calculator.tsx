import { useState } from "react";
import Buttons from "./Buttons";

export default function Calculator(){
    return(
        <div className="min-h-screen flex flex-col items-center justify-center mx-auto mt-20 w-[320px] text-5xl ">
            <div className="flex flex-col gap-4 w-[320px]">
                <input type="text" className="bg-gray-600 w-full p-2 text-right" />
            </div>

            <div className="grid grid-cols-4 w-[320px]">
                <Buttons label="AC" />
                <Buttons label = "+/-"/>
                <Buttons label = "%"/>
                <Buttons label = "/"/>
                <Buttons label = "7"/>
                <Buttons label = "8"/>
                <Buttons label = "9"/>
                <Buttons label = "*"/>
                <Buttons label = "4"/>
                <Buttons label = "5"/>
                <Buttons label = "6"/>
                <Buttons label = "-"/>
                <Buttons label = "1"/>
                <Buttons label = "2"/>
                <Buttons label = "3"/>
                <Buttons label = "+"/>
                <Buttons  className="col-span-2" label = "0"/>
                <Buttons label = "."/>
                <Buttons label = "="/>

            </div>
        </div>
    )
}