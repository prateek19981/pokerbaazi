import * as React from 'react'
import { View } from 'react-native'
import { styles } from './cashier-transactions.styles'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Bonuses } from './components/bonuses/bonuses'
import { Commissions } from './components/commissions/commissions'
import { RealCash } from './components/real-cash/real-cash'
import { Rewards } from './components/rewards/rewards'
import { Tds } from './components/tds/tds'
import { Deposits } from './components/deposits/deposits'
import { Withdrawals } from './components/withdrawals/withdrawals'
import { colors } from '../../../app/theme'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { Tabs } from './components/tabs/tabs'
import { useNavigation } from '@react-navigation/native'
import { OtpModal, useToaster } from '@components'
import { useStores } from '@models'
import { useState, useEffect } from 'react'
import { WalletTransactionTabs } from '../../models/wallet-transaction/constant'
import { observer } from 'mobx-react-lite'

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
  const { tab } = props.route?.params || {}
  const rootStore = useStores()
  const { personalInformation, getProfileDetails } = rootStore.UserStore
  const {
    isOTPDialogOpen,
    toggleOTPDialog,
    requestOtp,
    sendingOTP,
    otpError,
  } = rootStore.WithDrawStore

  const {
    isRevertSuccessful,
    revertTransaction,
  } = rootStore.WalletTransactionStore
  useToaster(ScreenID, rootStore.WithDrawStore)
  useToaster(ScreenID, rootStore.WalletTransactionStore)

  const [revertTransId, setRevertTransId] = useState('')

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
    toggleOTPDialog(ScreenID, false)
    revertTransaction(ScreenID, revertTransId, 'cash', otp)
  }
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'My Transactions'} />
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
          <Tab.Screen name="Rewards" component={Commissions} />
          <Tab.Screen name="Commission" component={Commissions} />
          <Tab.Screen name="TDS" component={Tds} />
          <Tab.Screen name="Bonus" component={Bonuses} />
        </Tab.Navigator>
      </View>
      <OtpModal
        enabled={isOTPDialogOpen[ScreenID]}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOTPSubmit}
        onResend={otpRequest}
        onClose={() => { toggleOTPDialog(ScreenID, false) }}
        isIncorrectOtp={otpError}
      />
    </View>
  )
})
