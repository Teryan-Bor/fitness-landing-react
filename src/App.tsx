import Navbar from "./components/navbar"
import Home from "@/components/home";
import Benefits from "./components/benefits";
import OurClasses from "./components/ourClasses";
import ConctactUs from "./components/contact";
import Footer from "./components/footer";
import ScrollToTop from "./components/ScrollToTop";

function App() {

  return (
    <div className="app text-gray-500 bg-gray-50">
      <Navbar />
      <Home />
      <Benefits />
      <OurClasses />
      <ConctactUs />
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
