import React, { ReactElement } from 'react'
import { View, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { LeaderboardWinnings } from '@components'
import { styles } from './home-screen-leaderboard.styles'

interface HomeScreenLeaderboardProps {
  containerStyle: ViewStyle | ViewStyle[]
  HeaderComponent: ReactElement
}

export const HomeScreenLeaderboard = observer((props: HomeScreenLeaderboardProps) => {
  const { HeaderComponent, containerStyle } = props
  const store = useStores()
  const { currentLBWinnings } = store.UserStore
  const { appSessionCount } = store.AppStateStore

  if (!currentLBWinnings) return null

  if (currentLBWinnings?.rank || (!currentLBWinnings?.rank && appSessionCount > 10)) {
    return (
      <View style={containerStyle}>
        {HeaderComponent}
        <View style={styles.BannerContainer}>
          <LeaderboardWinnings currentLBWinnings={currentLBWinnings} appSessionCount={appSessionCount} />
        </View>
      </View>
    )
  } else {
    return null
  }
})
