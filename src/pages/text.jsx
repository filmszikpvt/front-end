import { useState } from "react";

export default function TestPage(){
    //hooks liyanne mulinma
    const [count,setCount] = useState(150);
    const [status,setStatus] = useState("Online");
 
    return(
        <div className="w-full h-full flex justify-center items-center">
            <div className="flex justify-center items-center gap-[20px] flex-col">
                <div className="w-[500px] h-[500px]  bg-amber-50 text-white flex justify-center items-center gap-[25px] ">
                    <button onClick={()=>{setCount(count+1)}} className="w-[100px] bg-accent h-[40px] rounded-lg cursor-pointer">+</button>
                    <span className="text-accent text-5xl ">{count}</span>
                    <button onClick={()=>{setCount(count-1)}} className="w-[100px] bg-accent h-[40px] rounded-lg cursor-pointer">-</button>
                </div>
                <div className="flex flex-col justify-center items-center gap-[20px]">
                    <span className="text-accent text-5xl">{status}</span>
                    <div className="flex flex-row gap-[20px]">
                        <button onClick={()=>setStatus("Online")} className="w-[100px] bg-accent h-[40px] rounded-lg cursor-pointer ">Online</button>
                        <button onClick={()=>setStatus("Offline")} className="w-[100px] bg-accent h-[40px] rounded-lg cursor-pointer">Offlene</button>
                        <button onClick={()=>setStatus("Deactivate")} className="w-[100px] bg-accent h-[40px] rounded-lg cursor-pointer">Deactivate</button>
                    </div>
                </div>
            </div>
        </div>
    )
}