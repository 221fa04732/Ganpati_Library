'use client'

import { Unplug } from "lucide-react"
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast"

export default function Logout(){

    const router = useRouter();

    const logout = async()=>{
        try{
            const res = await axios.post('/api/logout');
            router.push('/login');
            router.refresh();
        }
        catch(err){
            toast.add({
                type: "error",
                description: "Server Error",
            });
        }
    }

    return(<button onClick={logout} className="flex items-center justify-center text-black gap-1 cursor-pointer hover:scale-105">
        <Unplug height={20} />
        <span className="hover:underline">Logout</span>
    </button>)
}