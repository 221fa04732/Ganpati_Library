import Image from "next/image"
import { UserGroup, RockingChair } from "lucide-react"

export default function Landing(){
    return(<div className="w-10/12 grid grid-cols-2">
        <div className="flex flex-col py-24">
            <div>
                <button className="flex justify-start items-center gap-4 border border-yellow-500 rounded-full px-6 py-1.5">
                    <div className="animate-ping h-2 w-2 bg-amber-500 rounded-full"></div>
                    <div>Live Seat Availability</div>
                </button>
            </div>
            <div className="flex gap-2 text-yellow-500 pt-12">
                <div>⎯⎯</div>
                <div>WELCOME TO</div>
            </div>
            <div className="font-extrabold text-9xl">Ganpati Library</div>
            <div className="pt-12 text-2xl font-bold text-gray-400">Welcome to Lakshmi Ganpati Library - Your <br></br>premier study destination.</div>
            <div className="flex gap-6 pt-16">
                <button className="flex gap-2 justify-center items-center bg-yellow-300 text-black rounded-full px-6 py-2 cursor-pointer text-xl font-semibold hover:shadow-lg shadow-yellow-500/50"><RockingChair className="animate-bounce" />Check Availability</button>
                <button className="flex gap-2 justify-center items-center border border-yellow-500 rounded-full px-6 py-2 cursor-pointer text-xl font-semibold hover:scale-105"><UserGroup className="animate-wiggle"/>New Registration</button>
            </div>
        </div>
        <div className="flex items-center justify-center">
            <Image width={600} height={600} src='/icon.png' alt="logo"></Image>
        </div>
    </div>)
}