import { Wifi, Sofa, AirVent, Droplets, Newspaper, Cctv, BatteryCharging, Moped } from "lucide-react"

export default function Amenities(){
    return(<div className="w-10/12 flex flex-col gap-2 justify-center items-center py-32">
        <div className="flex gap-2 text-yellow-500">
            <div>⎯⎯</div>
            <div>PREMIUM AMENITIES</div>
        </div>
        <div className="font-extrabold text-6xl pt-4 pb-12">Designed for Deep Focus</div>
        <div className="grid grid-cols-4 gap-12">

            <Card title="Air Conditioning" description="Climate-controlled environment for comfortable studying." icon={<AirVent className="text-cyan-300" height={50} width={50}/>}/>

            <Card title="High-Speed WiFi" description="Fast and reliable internet connection for uninterrupted studying." icon={<Wifi className="text-cyan-300" height={50} width={50}/>}/>
            
            <Card title="Reserved Seating" description="Guaranteed seat allocation for regular students" icon={<Sofa className="text-cyan-300" height={50} width={50}/>}/>

            <Card title="Water Filter" description="Clean and pure drinking water available throughout the day" icon={<Droplets className="text-cyan-300" height={50} width={50}/>}/>

            <Card title="Daily Newspaper" description="Current affairs and news updates for competitive exam preparation" icon={<Newspaper className="text-cyan-300" height={50} width={50}/>}/>

            <Card title="Parking Space" description="Secure parking facility for bikes and cars" icon={<Moped className="text-cyan-300" height={50} width={50}/>}/>

            <Card title="CCTV Surveillance" description="Complete premises monitored with CCTV cameras" icon={<Cctv className="text-cyan-300" height={50} width={50}/>}/>

            <Card title="Charging Points" description="Multiple charging points for phones and laptops" icon={<BatteryCharging className="text-cyan-300" height={50} width={50}/>}/>

        </div>
    </div>)
}

const Card = ({title , description , icon} : any) => {
    return(<div className="flex flex-col justify-center items-center gap-2 border border-yellow-100 rounded-xl p-6 hover:scale-102 hover:border-amber-200">
            <div>{icon}</div>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="text-center text-gray-400">{description}</p>
    </div>)
}