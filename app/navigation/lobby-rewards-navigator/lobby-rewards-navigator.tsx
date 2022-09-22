import React, { useEffect } from 'react'
import { LogBox, FlatList } from 'react-native'

import { CardView, CustomText, CustomTouchableOpacity } from '@components'
import { TabNames } from '@constants'

import { Store } from '../../screens/lobby-rewards/components'

import { styles } from '../lobby-rewards-navigator/lobby-rewards-navigator.styles'

interface LobbyRewardsTopNavigatorProps {
  setActiveTab: (tab) => void,
  activeTab: string
}

export const LobbyRewardsTopNavigator: React.FunctionComponent<LobbyRewardsTopNavigatorProps> = (props) => {
  const { setActiveTab, activeTab } = props

  useEffect(() => {
    LogBox.ignoreLogs([
      'Sending `onAnimatedValueUpdate` with no listeners registered.'
    ])
  }, [])

  const tabs = {
    [TabNames.STATUS]: {
      name: 'Status & Benefits',
    },
    [TabNames.STORE]: { name: 'Store' },
    [TabNames.HISTORY]: { name: 'History' },
    [TabNames.TIERS]: { name: 'All Tiers' },
    [TabNames.CONDITIONS]: { name: 'Terms & Conditions' },
    [TabNames.FAQ]: { name: 'FAQ\'s' }
  }

  const renderTab = ({ item }) => {
    return (
      <CustomTouchableOpacity
        onPress={() => setActiveTab(item)}
        style={[styles.TabBarContentContainerStyle, activeTab === item ? styles.ActiveTabContainerStyle : {}]}
      >
        <CustomText style={[styles.LabelStyle, activeTab === item ? styles.ActiveLabelStyle : {}]}>
          {tabs[item].name}
        </CustomText>
      </CustomTouchableOpacity>
    )
  }

  return (
    <CardView>
      <FlatList
        keyExtractor={(item) => item}
        data={Object.keys(tabs)}
        renderItem={renderTab}
        horizontal={true}
        style={styles.TabContainerStyle}
        showsHorizontalScrollIndicator={false}
      />
    </CardView>
  )
}
