import { createContext } from "react";
import { doctors } from "../assets/assets";

// Step 1: create a context (global data container)
export const AppContext = createContext(null);

// Step 2: create a provider component
const AppContextProvider = ({ children }) => {

  const currencySymbol= '$'
   const value ={
    doctors,
    currencySymbol
   }

  return (
    // Step 3: provide data to the whole app
    <AppContext.Provider value={{ doctors }}>
      {children}
    </AppContext.Provider>
  );
};

// Step 4: export provider as default
export default AppContextProvider;
