import Image from "next/image";
import Link from "next/link"
import { cookies } from "next/headers";
import Logout from "./logout";
import { Suspense } from "react";
import { PlugZap, CreditCard, Users, Armchair, LayoutDashboard } from "lucide-react";
async function AuthAction() {
  const cookieStore = await cookies();
  const token = cookieStore.get("GL_Token")?.value;

  return token ? <Logout /> : <Login />;
}

export default function Header(){

    type route_type = {
        path : string,
        name : string,
        icon : any
    };

    const routes: route_type[] = [{
            path : '/',
            name : 'Dashboard',
            icon : <LayoutDashboard height={20} />
        },{
            path : '/seat',
            name : 'Manage seat',
            icon : <Armchair height={20} />
        },{
            path : '/student',
            name : 'Students',
            icon : <Users height={20} />
        },{
            path : '/payments',
            name : 'Payments',
            icon : <CreditCard height={20} />
        }
    ];

    return(<div className="bg-yellow-100 flex justify-center items-center fixed w-full">
        <div className="flex justify-between w-10/12 h-16 border-b border-blue-50">
            <div className="flex justify-center items-center gap-2 cursor-pointer hover:scale-101">
                <Image width={100} height={100} src='/icon.png' alt="logo" className="max-h-8 max-w-8"></Image>
                <div className="text-2xl font-extrabold text-yellow-500">
                    Ganpati Library
                </div>
            </div>
            <div className="flex justify-center items-center gap-8 font-semibold">
                {routes.map((item, index)=>(
                    <div key={index}>
                        <Link href={item.path} className="flex items-center justify-center text-black gap-1 cursor-pointer hover:scale-105">
                            {item.icon}
                            <span className="hover:underline">{item.name}</span>
                        </Link>
                    </div>
                ))}
                <Suspense fallback={<div>hello</div>}>
                    <AuthAction />
                </Suspense>
            </div>
        </div>
    </div>)
}

function Login (){
    return(<Link href={'/login'} className="flex items-center justify-center text-black gap-1 cursor-pointer hover:scale-105">
        <PlugZap height={20} /> 
        <span className="hover:underline">Login</span>
    </Link>)
}