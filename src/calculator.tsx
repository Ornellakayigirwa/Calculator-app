import { useState } from "react";
import Buttons from "./Buttons";

export default function Calculator(){

    const[input, setInput] = useState("")

    const buttonClick = (value:string) => {
        setInput((prevInput)=> prevInput + value)
    };

    const handleClear = ()=>{
        setInput("")
    }
    

    return(
        <div className="min-h-screen flex flex-col items-center justify-center mx-auto mt-20 w-[320px] text-5xl ">
            <div className="flex flex-col gap-4 w-[320px]">
                <input type="text" value={input} className="bg-gray-600 w-full p-2 text-right" />
            </div>

            <div className="grid grid-cols-4 w-[320px]">
                <Buttons label="AC" onClick={handleClear}/>
                <Buttons label = "+/-" />
                <Buttons label = "%" />
                <Buttons label = "/" />

                <Buttons label = "7" onClick={()=>buttonClick("7")}/>
                <Buttons label = "8" onClick={()=>buttonClick("8")}/>
                <Buttons label = "9" onClick={()=>buttonClick("9")}/>
                <Buttons label = "*" />

                <Buttons label = "4" onClick={()=>buttonClick("4")}/>
                <Buttons label = "5" onClick={()=>buttonClick("5")}/>
                <Buttons label = "6" onClick={()=>buttonClick("6")}/>
                <Buttons label = "-" />

                <Buttons label = "1" onClick={()=>buttonClick("1")}/>
                <Buttons label = "2" onClick={()=>buttonClick("2")}/>
                <Buttons label = "3" onClick={()=>buttonClick("3")}/>
                <Buttons label = "+" />

                <Buttons  className="col-span-2" label = "0" onClick={()=>buttonClick("0")}/>
                <Buttons label = "." onClick={()=>buttonClick(".")}/>
                <Buttons label = "="/>

            </div>
        </div>
    )
}