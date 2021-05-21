import { useStores } from '@models'
import { useEffect } from 'react'

const SpecialSeriesScreens = [
  'SpecialSeriesInfo', 'SpecialSeriesSchedule', 'SpecialSeriesOffers', 'SpecialSeriesLeaderboard', // Special Series Screens
]

export function useNpsTabBarHeight(height? : number) {
  const store = useStores()

  const { tabBarHeight } = store.PokerSpecialSeriesStore
  const { previousRouteName, currentRouteName } = store.NavigationState

  const setTabBarHeight = () => {
    store.PokerSpecialSeriesStore.setTabBarHeight(height)
  }

  useEffect(() => {
    // do not set height again if the previous screen was one of SpecialSeriesScreens tab's screen
    if (height && height !== tabBarHeight && !SpecialSeriesScreens.includes(previousRouteName) && SpecialSeriesScreens.includes(currentRouteName)) {
      setTabBarHeight()
    }
  }, [height])

  return { tabBarHeight, setTabBarHeight }
}
