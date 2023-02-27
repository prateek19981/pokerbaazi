import React from 'react'
import { View, ImageBackground, Image } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

type DailyWinningsProps = {
  type: 'home' | 'leaderboard'
}

export const LeaderboardWinnings = observer((props: DailyWinningsProps) => {
  const navigation = useNavigation()
  const store = useStores()

  return (
    <View>
    </View>
  )
})
