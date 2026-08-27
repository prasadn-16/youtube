import "./App.css";
import Head from "./components/Head";
import Body from "./components/Body";
import { useState } from "react";
import HamburgerContext from "./context/HamburgerContext";
function App() {
  const [flag, setFlag] = useState(true);
  return (
    <>
      <HamburgerContext.Provider value={{ flag, setFlag }}>
        <Head />
        <Body />
      </HamburgerContext.Provider>
    </>
  );
}

export default App;
