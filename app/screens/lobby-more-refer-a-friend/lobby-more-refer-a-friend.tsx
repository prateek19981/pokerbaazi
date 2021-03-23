import * as React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'
import { Device } from '@utils'
import { colors, Icon } from '@theme'
import { ScreenHeader, useToaster } from '@components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { NavigationContainer, useNavigation } from '@react-navigation/native'
import { Tabs } from './tabs/tabs'
import { ReferAndEarn } from './refer-&-earn/refer-&-earn'
import { Transactions } from './transaction-raf/transaction-raf'
import { FriendsInvited } from './friends-invited/friends-invited'
import { useEffect, useRef } from 'react'
import { useStores } from '@models'
import { DialogStateEnum } from '../../models/constants'
import { styles } from './lobby-more-refer-a-friend.styles'

const Tab = createMaterialTopTabNavigator()
const ScreenID = 'Referral'

export interface ReferralProps {
  route: {
    params: {
      tab?: string
    }
  }
}

export const Referral: React.FunctionComponent<ReferralProps> = observer((props) => {
  const { tab } = props.route?.params || {}
  const store = useStores()
  const navigation = useNavigation()
  const authDetails = store.AuthDetails
  const { updateLoader } = store.ReferralStore
  useEffect(() => {
    return () => {
      updateLoader()
    }
  }, [])

  const navigateToRefferal = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/promotions',
      title: 'Invite & Earn',
    })
  }

  const getRightComponent = () => (
    <TouchableOpacity onPress={() => navigateToRefferal()}>
      <Icon name={'tool-tip-dark-icon'} color={colors.palette.white} size={24} />
    </TouchableOpacity>
  )

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader
        title={'Invite & Earn'}
        showUserAvatar={authDetails.isLoggedIn}
        avatarImage={authDetails.isLoggedIn && authDetails.avatarImage}
        rightComponent={getRightComponent()}
      />
      <View style={{ flex: 1, height: 43 }}>
        <Tab.Navigator initialRouteName={tab} initialLayout={{ flex: 1 }}
          screenOptions={{
            indicatorStyle: styles.IndicatorStyle,
            showIcon: true,
            activeTintColor: colors.palette.white,
            inactiveTintColor: colors.palette.grey9E,
            pressColor: colors.palette.transparent,
          }} tabBar={props => <Tabs {...props} />}>
          <Tab.Screen name={'Refer & Earn'} component={ReferAndEarn} />
          <Tab.Screen name={'Transactions'} component={Transactions} />
          <Tab.Screen name={'Friends Invited'} component={FriendsInvited} />
        </Tab.Navigator>
      </View>

    </View>
  )
})
