import Image from "next/image"
import { Mail, Phone } from "lucide-react"

export default function Footer(){
    return (
        <div className="w-full flex flex-col justify-center items-center">
            <div className="w-10/12 border-t my-12">
                <div className="grid grid-cols-3 gap-12 my-12">
                    <div className="flex flex-col justify-start items-start gap-6">
                        <div className="flex justify-start items-center gap-2 cursor-pointer hover:scale-101">
                            <Image width={100} height={100} src='/icon.png' alt="logo" className="max-h-8 max-w-8"></Image>
                            <div className="text-2xl font-extrabold text-yellow-500">
                                Ganpati Library
                            </div>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <div className="text-xs">
                                Welcome to Ganpati Library - Your premier study destination
                            </div>
                        </div>
                        <div>
                            <button className="bg-yellow-200 hover:bg-yellow-300 px-10 py-5 rounded-xl hover:scale-105 cursor-pointer font-semibold text-black">Join Our Community →</button>
                        </div>
                    </div>
                    <div className="flex flex-col justify-start items-start gap-2">
                        <div className="font-bold pb-6 text-yellow-500">NAVIGATE</div>
                        <button className="cursor-pointer hover:text-yellow-500">Dashboard</button>
                        <button className="cursor-pointer hover:text-yellow-500">Contact Us</button>
                        <button className="cursor-pointer hover:text-yellow-500">Refund</button>
                        <button className="cursor-pointer hover:text-yellow-500">Privacy Policy</button>
                        <button className="cursor-pointer hover:text-yellow-500">Terms & Conditions</button>
                    </div>
                    <div className="flex flex-col justify-start items-start gap-2">
                        <div className="font-bold pb-6 text-yellow-500">GET IN TOUCH</div>
                        <div className="flex justify-center items-center gap-6 cursor-pointer ">
                            <Phone  className="hover:scale-115 hover:text-yellow-500"/>
                            <div className="flex flex-col">
                                <span className="text-xs">Primary Line</span>
                                <span className="font-semibold text-yellow-500">+91- 0000000000</span>
                            </div>
                        </div>
                        <div className="flex justify-center items-center gap-6 cursor-pointer">
                            <Mail className="hover:scale-115 hover:text-yellow-500"/>
                            <div className="flex flex-col">
                                <span className="text-xs">Email Support</span>
                                <span className="font-semibold text-yellow-500">xyz@gmail.com</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mb-12 border-t px-12 pt-2">© 2027 Ganpati Library. All Rights Reserved.</div>
        </div>
    )
}