import React from "react"
import { observer } from "mobx-react-lite"
import { View, Text, TouchableOpacity } from 'react-native'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { styles } from './lobby-rewards.styles'
import { ScreenHeader } from '@components'
import { Tabs } from './components/tabs/tabs'
import { StatusBenefits, Store, History } from './components'
import { Device } from '@utils'
import { colors, fonts, Icon } from '@theme'
import RewardsStar from './assets/rewards-star.svg'
import ArrowRight from './assets/arrow-right.svg'
import { URL } from '../static-screen-urls'
import { useNavigation } from '@react-navigation/native'
import FocusAwareStatusBar from './components/focus-aware-status-bar/focus-aware-status.bar'

const Tab = createMaterialTopTabNavigator()

interface LobbyRewardsProps {
}

export const LobbyRewards: React.FunctionComponent<LobbyRewardsProps> = (props) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  // const rootStore = useStores()

  // Pull in navigation via hook
  const navigation = useNavigation()
  const width = Device.screenWidth * 0.75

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
        <Tab.Navigator lazy={true} initialLayout={{ width: width, height: 42 }} tabBar={props => <Tabs {...props} />}>
          <Tab.Screen name="Status & Benefits" component={StatusBenefits} />
          <Tab.Screen name="Store" component={Store} />
          <Tab.Screen name="History" component={History} />
        </Tab.Navigator>
        <TouchableOpacity activeOpacity={0.6}
          style={ styles.FaqTabContainer }
          onPress={() => {
            navigation.navigate('BrowserView', {
              uri: URL.HELP_DESK,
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
