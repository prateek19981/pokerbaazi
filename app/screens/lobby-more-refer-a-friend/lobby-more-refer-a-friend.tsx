import * as React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'
import { Device } from '@utils'
import { colors, Icon } from '@theme'
import { ScreenHeader, useToaster } from '@components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
// import { styles } from './components/'
import { NavigationContainer } from '@react-navigation/native'
import { Tabs } from './tabs/tabs'
import { ReferAndEarn } from './refer-&-earn/refer-&-earn'
import { Transactions } from './transaction-raf/transaction-raf'
import { FriendsInvited } from './friends-invited/friends-invited'
// import { DepositLimit } from './components/deposit-limit/deposit-limit'
// import { SelfExclusion } from './components/self-exclusion/self-exclusion'
// import { CashLimit } from './components/cash-limit/cash-limit'
// import { OFCLimit } from './components/ofc-limit/ofc-limit'
import { useEffect, useRef } from 'react'
import { useStores } from '@models'
import { DialogStateEnum } from '../../models/constants'
import { styles } from './lobby-more-refer-a-friend.styles'

const Tab = createMaterialTopTabNavigator()
const ScreenID = 'Referral'

export interface ReferralProps {}

export const Referral: React.FunctionComponent<ReferralProps> = observer(props => {

  return (
    <SafeAreaView edges={Device.isIOS ? ['bottom'] : []} style={{ flex: 1 }}>
      <ScreenHeader
        title={'Referrals'}
      />
      <Tab.Navigator initialLayout={{ flex: 1 }} tabBarOptions={{
        indicatorStyle: styles.IndicatorStyle,
        showIcon: true,
        activeTintColor: colors.palette.white,
        inactiveTintColor: 'grey',
        // labelStyle: styles.LabelStyle,
        pressColor: colors.palette.transparent,
      }} tabBar={props => <Tabs {...props} />}>
        <Tab.Screen name={'Refer & Earn'} component={ReferAndEarn} />
        <Tab.Screen name={'Transactions'} component={Transactions} />
        <Tab.Screen name={'Friends Invited'} component={FriendsInvited} />
      </Tab.Navigator>
    </SafeAreaView>
  )
})
