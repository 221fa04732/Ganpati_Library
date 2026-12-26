import Footer from "@/components/common/footer";
import Landing from "@/components/dashboard/landing";
import Amenities from "@/components/dashboard/amenities";

export default function Dashboard(){
  return (<div className="h-lvh mt-16">
    <div className="w-full flex flex-col items-center justify-start">
      <Landing />
      <Amenities />
    </div>
    <Footer />
  </div>)
}