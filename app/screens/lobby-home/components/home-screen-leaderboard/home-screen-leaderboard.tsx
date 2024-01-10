import React, { ReactElement } from 'react'
import { View, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'

import { LeaderboardDailyWinnings } from '@components'

interface HomeScreenLeaderboardProps {
  containerStyle: ViewStyle | ViewStyle[]
  HeaderComponent: ReactElement
}

export const HomeScreenLeaderboard = observer((props: HomeScreenLeaderboardProps) => {

  const { HeaderComponent, containerStyle } = props

  return (
    <View style={containerStyle}>
      {HeaderComponent}
      <LeaderboardDailyWinnings type={'home'} />
    </View>
  )
})
