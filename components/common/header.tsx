import Image from "next/image";
import Link from "next/link"

export default function Header(){

    type route_type = {
        path : string,
        name : string
    };

    const routes: route_type[] = [{
            path : '/',
            name : 'Dashboard'
        },{
            path : '/seat',
            name : 'Manage seat'
        },{
            path : '/student',
            name : 'Manage students'
        },{
            path : '/payments',
            name : 'Payments'
        }
    ];

    return(<div className="bg-yellow-50 flex justify-center items-center fixed w-full">
        <div className="flex justify-between w-10/12 h-16 border-b border-blue-50">
            <div className="flex justify-center items-center gap-2 cursor-pointer hover:scale-101">
                <Image width={100} height={100} src='/icon.png' alt="logo" className="max-h-8 max-w-8"></Image>
                <div className="text-2xl font-extrabold text-yellow-500">
                    Ganpati Library
                </div>
            </div>
            <div className="flex justify-center items-center gap-8  font-semibold">
                {routes.map((item, index)=>(
                    <div key={index}>
                        <Link href={item.path} className="cursor-pointer transition-all duration-200 text-yellow-400 hover:text-yellow-500 hover:underline">{item.name}</Link>
                    </div>
                ))}
            </div>
        </div>
    </div>)
}