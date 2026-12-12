import { createContext } from 'react'

const AppContext = createContext(null)

export function AppContextProvider({ children }) {
  return (
    <AppContext.Provider value={null}>{children}</AppContext.Provider>
  )
}
