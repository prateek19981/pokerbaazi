import React from 'react'
import { FlatList } from 'react-native'

import { CardView, CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './lobby-more-refer-a-friend-navigator.styles'

export interface ReferralTopNavigatorProps {
  setActiveTab: (tab) => void
  activeTab: string
}

export const ReferralTopNavigator: React.FunctionComponent<ReferralTopNavigatorProps> = props => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { setActiveTab, activeTab } = props
  const {
    updateReferralTransactionData,
    updateReferralListData,
    updateTotalRecords,
    updateTransactionSelectedFilter,
    updateFriendsSelectedFilter,
  } = store.ReferralStore

  const tabs = {
    ReferAndEarn: { name: 'Invite and Earn', },
    Transactions: { name: 'Transactions' },
    Friends: { name: 'Friends Invited' },
    HowItWorks: { name: 'How It Works' },
  }

  const handleOnPress = item => {
    if (activeTab === item) return
    updateReferralTransactionData([])
    updateReferralListData([])
    updateTotalRecords(0)
    updateTransactionSelectedFilter({})
    updateFriendsSelectedFilter({})
    setActiveTab(item)
  }

  const renderTab = ({ item }) => {
    return (
      <CustomTouchableOpacity
        onPress={() => handleOnPress(item)}
        style={[styles.TabBarContentContainerStyle, activeTab === item ? styles.ActiveTabContainerStyle : {}]}
      >
        <CustomText style={[styles.LabelStyle, activeTab === item ? styles.ActiveLabelStyle : {}]}>{tabs[item].name}</CustomText>
      </CustomTouchableOpacity>
    )
  }

  return (
    <CardView>
      <FlatList
        keyExtractor={item => item}
        data={Object.keys(tabs)}
        renderItem={renderTab}
        horizontal={true}
        style={styles.TabContainerStyle}
        showsHorizontalScrollIndicator={false}
      />
    </CardView>
  )
}
