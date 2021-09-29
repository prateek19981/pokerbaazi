import * as React from 'react'
import { useEffect, useState } from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import ReferAndEarn from './refer-&-earn/refer-&-earn'
import Transactions from './transaction-raf/transaction-raf'
import FriendsInvited from './friends-invited/friends-invited'
import HowItWorks from './how-it-works/how-it-works'
import { trackEventCleverTap } from '@utils'
import { DIALOG_STATE, RAF_COMPONENT_HEIGHT } from '@constants'
import { useStores } from '@models'
import { translate } from '@translate'
import { observer } from 'mobx-react-lite'
import { ReferralProps } from './lobby-more-refer-a-friend.props'
import { useNavigation } from '@react-navigation/native'

export const Referral: React.FunctionComponent<ReferralProps> = observer((props) => {
  console.log("RERENDERED")
  const store = useStores()
  const [activeTab, setActiveTab] = useState('ReferAndEarn')
  const navigation = useNavigation()

  useEffect(() => {
    trackEventCleverTap(
      translate('trackingEventNames.rafScreenOpen'),
      store.AuthStore.userNickname,
      store.AuthStore.userNickname,
    )
  }, [])

  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    store.ToasterStore.showDialog({
      id: translate('inviteAndEarn.RAFscreenId'),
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
    <View
      style={{ display: item === activeTab ? 'flex' : 'none', height: RAF_COMPONENT_HEIGHT }}
      key={`rewards-tabs-${index}`}
    >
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

  const RenderTabComponents = () => {
    return (
      <>
        {Object.keys(tabs).map((item, index) => {
          return renderTabsComp({ item, index })
        })}
      </>
    )
  }

  return (
    <>
      {/* Add Bonus Modal if needed */}
      {/* <BonusModal /> */}
      <ScreenHeader title={'Invite & Earn'} onBackButtonPress={onBackButtonPress} />
      <RenderTabComponents />
    </>
  )
})
