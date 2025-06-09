import React, { createContext, useContext } from 'react'
import { SharedValue, useSharedValue } from 'react-native-reanimated'

type ScrollContextType = {
  scrollY: SharedValue<number>
}

const ScrollContext = createContext<ScrollContextType>({
  scrollY: { value: 0 } as SharedValue<number>
})

export const ScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const scrollY = useSharedValue(0)

  return (
    <ScrollContext.Provider value={{ scrollY }}>
      {children}
    </ScrollContext.Provider>
  )
}

export const useScroll = (): ScrollContextType => useContext(ScrollContext)