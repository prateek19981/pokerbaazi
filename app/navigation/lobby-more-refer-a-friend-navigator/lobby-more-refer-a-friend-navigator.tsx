import React from 'react'
import { FlatList, Text, TouchableOpacity } from 'react-native'
import { styles } from './lobby-more-refer-a-friend-navigator.styles'
import { CardView } from '@components'
import { useStores } from '@models'

export interface ReferralTopNavigatorProps {
  setActiveTab: (tab) => void
  activeTab: string
  isRAFLoader: boolean
  setIsRAFLoader: any
}

export const ReferralTopNavigator: React.FunctionComponent<ReferralTopNavigatorProps> = props => {
  const store = useStores()
  const { setActiveTab, activeTab, isRAFLoader, setIsRAFLoader } = props
  const {
    updateReferralTransactionData,
    updateReferralListData,
    updateTotalRecords,
    updateTransactionSelectedFilter,
    updateFriendsSelectedFilter,
  } = store.ReferralStore

  const tabs = {
    ReferAndEarn: {
      name: 'Invite and Earn',
    },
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
    if (!isRAFLoader) {
      setIsRAFLoader(true)
    }
  }

  const renderTab = ({ item }) => {
    return (
      <TouchableOpacity
        onPress={() => handleOnPress(item)}
        style={[styles.TabBarContentContainerStyle, activeTab === item ? styles.ActiveTabContainerStyle : {}]}
      >
        <Text style={[styles.LabelStyle, activeTab === item ? styles.ActiveLabelStyle : {}]}>{tabs[item].name}</Text>
      </TouchableOpacity>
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
