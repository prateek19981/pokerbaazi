import * as React from 'react'
import { useState, useEffect } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { Tabs } from './components/tabs/tabs'
import { Deposits } from './components/deposits/deposits'
import { Withdrawals } from './components/withdrawals/withdrawals'
import { Rewards } from './components/rewards/rewards'
import { Commissions } from './components/commissions/commissions'
import { Tds } from './components/tds/tds'
import { Bonuses } from './components/bonuses/bonuses'

import { styles } from './cashier-transactions.styles'
import { colors } from '@theme'
import { OtpModal, useToaster, ScreenHeader, LoadProgress } from '@components'

import { useStores } from '@models'
import { WalletTransactionTabs } from '../../models/wallet-transaction/constant'

const ScreenID = 'MyTransaction'
const Tab = createMaterialTopTabNavigator()

export interface CashierTransactionsProps {
  route: {
    params: {
      tab?: string
    }
  }
}

export const CashierTransactions: React.FunctionComponent<CashierTransactionsProps> = observer((props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const { tab } = props.route?.params || {}
  const rootStore = useStores()
  const { personalInformation, getProfileDetails } = rootStore.UserStore
  const {
    isOTPDialogOpen,
    toggleOTPDialog,
    requestOtp,
    sendingOTP,
  } = rootStore.WithDrawStore

  const {
    revertTransaction,
    isRevertSuccessful,
    otpError
  } = rootStore.WalletTransactionStore
  useToaster(ScreenID, rootStore.WithDrawStore)
  useToaster(ScreenID, rootStore.WalletTransactionStore)

  const [revertTransId, setRevertTransId] = useState('')

  useEffect(() => {
    if (isOTPDialogOpen[ScreenID]) {
      setIsDialogOpen(isOTPDialogOpen[ScreenID])
    }
  }, [isOTPDialogOpen[ScreenID]])

  useEffect(() => {
    getProfileDetails('PersonalInfo', ['personal_info'])
  }, [])

  const otpRequest = () => {
    requestOtp(ScreenID)
  }

  const onRevert = (transId) => {
    setRevertTransId(transId)
    otpRequest()
  }

  const onOTPSubmit = (otp) => {
    revertTransaction(ScreenID, revertTransId, 'cash', otp, () => {
      toggleOTPDialog(ScreenID, false)
      setIsDialogOpen(false)
    })
  }

  const onCloseHandler = () => {
    toggleOTPDialog(ScreenID, false)
    setIsDialogOpen(false)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'My Transactions'} />
      {(sendingOTP || isRevertSuccessful) && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={true} />
        </View>
      )}
      <View style={styles.NavigationContainer}>
        <Tab.Navigator initialRouteName={tab}
          screenOptions={{
            lazy: true,
            tabBarIndicatorStyle: styles.IndicatorStyle,
            tabBarActiveTintColor: colors.palette.blue04,
            tabBarInactiveTintColor: colors.palette.grey9E,
            tabBarLabelStyle: styles.LabelStyle,
            tabBarPressColor: colors.palette.transparent,
            tabBarBounces: true,
            tabBarScrollEnabled: true,
            tabBarItemStyle: styles.TabBarContentContainerStyle
          }}
        >
          <Tab.Screen name="Deposits" component={Deposits} />
          <Tab.Screen name="Withdrawals">
            {() => <Withdrawals onRevert={onRevert} />}
          </Tab.Screen>
          <Tab.Screen name="Rewards" component={Rewards} />
          <Tab.Screen name="Commission" component={Commissions} />
          <Tab.Screen name="TDS" component={Tds} />
          <Tab.Screen name="Bonus" component={Bonuses} />
        </Tab.Navigator>
      </View>
      <OtpModal
        enabled={isDialogOpen}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOTPSubmit}
        onResend={otpRequest}
        onClose={onCloseHandler}
        isIncorrectOtp={otpError}
      />
    </View>
  )
})
