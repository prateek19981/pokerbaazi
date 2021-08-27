import React from 'react'
import { FlatList, Text, TouchableOpacity } from 'react-native'
import { Transactions } from '../../screens/lobby-more-refer-a-friend/transaction-raf/transaction-raf'
import { styles } from './lobby-more-refer-a-friend-navigator.styles'
import { CardView } from '@components'

export interface ReferralTopNavigatorProps {
  setActiveTab: (tab) => void
  activeTab: string
}

export const ReferralTopNavigator: React.FunctionComponent<ReferralTopNavigatorProps> = (props) => {
  const { setActiveTab, activeTab } = props

  const tabs = {
    'ReferAndEarn': {
      name: 'Refer and Earn',
    },
    'Transactions': { name: 'Transactions' },
    'Friends': { name: 'Friends Invited' },
    'HowItWorks': { name: 'How It Works' },
  }

  const renderTab = ({ item }) => {
    return (
      <TouchableOpacity
        onPress={() => setActiveTab(item)}
        style={[styles.TabBarContentContainerStyle, activeTab === item ? styles.ActiveTabContainerStyle : {}]}
      >
        <Text style={[styles.LabelStyle, activeTab === item ? styles.ActiveLabelStyle : {}]}>{tabs[item].name}</Text>
      </TouchableOpacity>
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
