import { createContext, type Dispatch, type SetStateAction } from "react";

// 1. Define the exact shape of your Context
interface HamburgerContextType {
  flag: boolean;
  setFlag: Dispatch<SetStateAction<boolean>>; 
}


const HamburgerContext = createContext<HamburgerContextType>({
  flag: false,
  setFlag: () => {},
});

export default HamburgerContext;