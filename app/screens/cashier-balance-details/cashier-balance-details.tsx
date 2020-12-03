import * as React from 'react'
import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { ScreenHeader } from '@components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Tabs } from './components/tabs/tabs'
import { Summary } from './components/summary/summary'
import { AccountLedger } from './components/account-ledger/account=ledger'
import { useStores } from '@models'
import { useEffect } from 'react'

const Tab = createMaterialTopTabNavigator()
const ScreenID = 'Cashier.BalanceDetail'

export interface BalanceDetailsProps {}

export const CashierBalanceDetails: React.FunctionComponent<BalanceDetailsProps> = (props) => {
  const rootStore = useStores()
  const { getWithDrawableBalance } = rootStore.LockedAmountStore

  useEffect(() => { getWithDrawableBalance(ScreenID) }, [])

  return (
    <SafeAreaView edges={Device.isIOS ? ['bottom'] : []} style={{ flex: 1 }}>
      <ScreenHeader title={'Balance Details'}/>
      <Tab.Navigator initialLayout={{}} tabBar={ props => <Tabs {...props} />}>
        <Tab.Screen name={'Summary'} component={Summary}/>
        <Tab.Screen name={'Account Ledger'} component={AccountLedger}/>
      </Tab.Navigator>
    </SafeAreaView>
  )
}
