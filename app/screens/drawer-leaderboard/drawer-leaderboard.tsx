import * as React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './drawer-leaderboard.styles'
import { Device } from '@utils'
import { useNavigation } from '@react-navigation/core'
import { LeaderboardsTopNavigator } from '../../navigation/drawer-leaderboard-navigator'

export interface LeaderboardsProps {
  navigation: any
  route: {
    params: {
      tab?: string
      goBackRoute?: string
      goBackRouteParams?: string
    }
  }
}

export const Leaderboards: React.FunctionComponent<LeaderboardsProps> = ({ route }) => {
  const width = Device.screenWidth
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const navigation = useNavigation()
  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Leaderboards'} onBackButtonPress={onBackButtonPress}/>
      <LeaderboardsTopNavigator/>
    </View>
  )
}
