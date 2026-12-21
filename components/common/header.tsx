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

    return(<div className="bg-blue-100 flex justify-center items-center fixed w-full">
        <div className="flex justify-between w-10/12 h-14">
            <div className="flex justify-center items-center gap-2">
                <img src={'icon.png'} alt="logo" className="max-h-8 max-w-8"></img>
                <div className="text-2xl font-extrabold text-blue-500">
                    Ganpati Library
                </div>
            </div>
            <div className="flex justify-center items-center gap-8 text-lg font-bold">
                {routes.map((item, index)=>(
                    <div key={index}>
                        <Link href={item.path} className="cursor-pointer transition-all duration-200 hover:scale-110 hover:text-blue-400 hover:underline">{item.name}</Link>
                    </div>
                ))}
            </div>
        </div>
    </div>)
}