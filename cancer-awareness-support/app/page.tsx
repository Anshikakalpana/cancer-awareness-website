import Image from "next/image";
import Mainpage from "./mainpage/page";
import Navbar from "./Navbar/page";
import Quotes from "./quotes/page";
import Dashboard from "./dashboard/page";
import Contact from "./contactus/contactus";

export default function Home() {
  return (
  <div>
<Navbar/>
   <Mainpage/>
   <Quotes/>
   <Dashboard/>
   <Contact/>
    </div>
  );
}
