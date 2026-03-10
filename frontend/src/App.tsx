import Home from "./pages/Home"
import { Toaster } from "react-hot-toast"
import "./styles.css"

function App() {

  return (
    <>
      <Toaster position="top-right" />
      <Home />
    </>
  )

}

export default App