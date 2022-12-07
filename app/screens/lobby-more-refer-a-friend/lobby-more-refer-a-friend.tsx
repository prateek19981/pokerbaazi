import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { ScreenHeader } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'
import { translate } from '@translate'

import ReferAndEarn from './refer-&-earn/refer-&-earn'
import Transactions from './transaction-raf/transaction-raf'
import FriendsInvited from './friends-invited/friends-invited'
import HowItWorks from './how-it-works/how-it-works'

import { ReferralProps } from './lobby-more-refer-a-friend.props'
import { makeStyles } from './lobby-more-refer-a-friend.styles'
import { useTheme } from '@theme'

export const Referral: React.FunctionComponent<ReferralProps> = observer(() => {
  const store = useStores()
  const isFocused = useIsFocused()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [activeTab, setActiveTab] = useState('ReferAndEarn')
  const navigation = useNavigation()

  useEffect(() => {
    trackEventCleverTap(TRACK_EVENTS.RAF_SCREEN_OPEN, store.AuthStore)
  }, [])

  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    store.ToasterStore.showDialog({
      id: translate('inviteAndEarn.inviteAndEarn'),
      status,
      header,
      message,
      note,
      buttons,
    })
  }

  const onPressRCBIcon = () => {
    openDialog('accountApi.rafRCBInfoHeader', 'accountApi.rafRCBInfoMessage')
  }

  const onPressCommissionIcon = () => {
    openDialog('accountApi.rafCommissionInfoHeader', 'accountApi.rafCommissionInfoMessage')
  }

  const onPressGameplayBonusIcon = () => {
    openDialog('accountApi.rafGameplayBonusInfoHeader', 'accountApi.rafGameplayBonusInfoMessage')
  }

  const onPressBonusInfoIcon = () => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.NONE,
      header: translate('accountApi.bonusInfo'),
      messageList: [
        {
          label: translate('accountApi.rafCommissionInfoHeader'),
          description: translate('accountApi.rafCommissionInfoMessage'),
        },
        {
          label: translate('accountApi.rafGameplayBonusInfoHeader'),
          description: translate('accountApi.rafGameplayBonusInfoMessage'),
        },
      ],
    })
  }

  const onTabChange = (tabName) => {
    setActiveTab(tabName)
  }

  const tabs = {
    ReferAndEarn: {
      name: 'ReferAndEarn',
      component: (
        <ReferAndEarn
          activeTab={activeTab}
          tabChange={onTabChange}
          setActiveTab={setActiveTab}
          onPressRCBIcon={onPressRCBIcon}
          onPressCommissionIcon={onPressCommissionIcon}
          onPressGameplayBonusIcon={onPressGameplayBonusIcon}
          onPressBonusInfoIcon={onPressBonusInfoIcon}
        />
      ),
    },
    Transactions: {
      name: 'Transactions',
      component: (
        <Transactions
          activeTab={activeTab}
          onPressRCBIcon={onPressRCBIcon}
          onPressCommissionIcon={onPressCommissionIcon}
          tabChange={onTabChange}
          setActiveTab={setActiveTab}
        />
      ),
    },
    Friends: {
      name: 'FriendsInvited',
      component: (
        <FriendsInvited activeTab={activeTab} tabChange={onTabChange} setActiveTab={setActiveTab} />
      ),
    },
    HowItWorks: {
      name: 'HowItWorks',
      component: <HowItWorks activeTab={activeTab} setActiveTab={setActiveTab} />,
    },
  }
  const renderTabsComp = ({ item, index }) => (
    <View key={`raf-tabs-${index}`} style={item === activeTab ? styles.ActiveTab : styles.InactiveTab } >
      {tabs[item].component}
    </View>
  )

  const onBackButtonPress = () => {
    if (activeTab === 'ReferAndEarn') {
      navigation.goBack()
    } else {
      setActiveTab('ReferAndEarn')
    }
  }

  const TabComponents = () => {
    return (
      <>
        {Object.keys(tabs).map((item, index) => {
          return renderTabsComp({ item, index })
        })}
      </>
    )
  }

  if (!isFocused) {
    return null
  }

  return (
    <View style={styles.Container}>
      {/* Add Bonus Modal if needed */}
      {/* <BonusModal /> */}
      <ScreenHeader title={'Invite & Earn'} onBackButtonPress={onBackButtonPress} />
      <TabComponents />
    </View>
  )
})
