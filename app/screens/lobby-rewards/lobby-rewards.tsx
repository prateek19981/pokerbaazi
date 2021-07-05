import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { ScreenHeader } from '@components'
import { Icon } from '@theme'
import { config } from '@config'

import FocusAwareStatusBar from './components/focus-aware-status-bar/focus-aware-status.bar'
import { LobbyRewardsTopNavigator } from '../../navigation/lobby-rewards-navigator'
import RewardsStar from './assets/rewards-star.svg'

import { styles } from './lobby-rewards.styles'

interface LobbyRewardsProps {}

export const LobbyRewards: React.FunctionComponent<LobbyRewardsProps> = () => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  // const rootStore = useStores()

  // Pull in navigation via hook
  const navigation = useNavigation()

  return (
    <View style={styles.Container}>
      <ScreenHeader
        containerStyle={ styles.ScreenHeaderContainer }
        centerComponent={<View style={ styles.ScreenHeaderCenter }>
          <RewardsStar/>
          <Text style={styles.RegularStyle}>Baazi Rewards</Text>
          <Text style={styles.SuperStyle}>TM</Text>
        </View>}
      />
      <FocusAwareStatusBar barStyle="dark-content" />
      <View style={ styles.TabBarContainer }>
        <LobbyRewardsTopNavigator/>
        <TouchableOpacity activeOpacity={0.6}
          style={ styles.FaqTabContainer }
          onPress={() => {
            navigation.navigate('BrowserView', {
              uri: config.STATIC_SCREENS.HELP_DESK,
              title: 'How To Play Poker',
            })
          }}>
          <View style={ styles.FaqTab }>
            <View style={ styles.FaqTabTextContainer }>
              <Text style={ styles.FaqText }>FAQ’s</Text>
            </View>
            <Icon name={'arrow-right'} size={18} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  )
}
