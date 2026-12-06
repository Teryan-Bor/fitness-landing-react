import Navbar from "./components/navbar"
import Home from "@/components/home";
import Benefits from "./components/benefits";

function App() {

  return (
    <div className="app text-gray-500 bg-gray-50">
      <Navbar />
      <Home />
      <Benefits />
    </div>
  )
}

export default App
