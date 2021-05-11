import * as React from 'react'
import { TouchableOpacity, View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'
import { Device } from '@utils'
import { colors, Icon } from '@theme'
import { ScreenHeader, useToaster } from '@components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { NavigationContainer, useNavigation } from '@react-navigation/native'
import { ReferAndEarn } from './refer-&-earn/refer-&-earn'
import { Transactions } from './transaction-raf/transaction-raf'
import { FriendsInvited } from './friends-invited/friends-invited'
import { lazy, useEffect, useRef } from 'react'
import { useStores } from '@models'
import { DialogStateEnum } from '../../models/constants'
import { styles } from './lobby-more-refer-a-friend.styles'
import { HowItWorks } from './how-it-works'

const Tab = createMaterialTopTabNavigator()
const ScreenID = 'Referral'

export interface ReferralProps {
  route: {
    params: {
      tab?: string
    }
  }
}

const routes = [
  {
    name: 'Refer & Earn',
    component: ReferAndEarn
  },
  {
    name: 'Transactions',
    component: Transactions
  },
  {
    name: 'Friends Invited',
    component: FriendsInvited
  },
  {
    name: 'How It Works?',
    component: HowItWorks
  }

]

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

  const getTextStyle = (focused) => ({
    color: colors.palette[focused ? 'blue67' : 'grey9E'],
    opacity: focused ? 1 : 0.5
  })

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader
        title={'Invite & Earn'}
        showUserAvatar={authDetails.isLoggedIn}
        avatarImage={authDetails.isLoggedIn && authDetails.avatarImage}
      />
      <View style={{ flex: 1, height: 43 }}>
        <Tab.Navigator
          initialRouteName={tab}
          initialLayout={{ flex: 1 }}
          screenOptions={{
            lazy: true,
            tabBarStyle: styles.TabBarStyle,
            tabBarIndicatorStyle: styles.IndicatorStyle,
            tabBarActiveTintColor: colors.palette.blue67,
            tabBarInactiveTintColor: colors.palette.grey9E,
            tabBarLabelStyle: styles.LabelStyle,
            tabBarIconStyle: styles.NavigatorIconStyle,
            tabBarPressColor: colors.palette.transparent,
            tabBarPressOpacity: 0.6,
          }}
        >
          {routes.map(route => (
            <Tab.Screen
              name={route.name}
              key={route.name}
              component={route.component}
              options={{ tabBarLabel: ({ focused }) => <Text style={[styles.LabelStyle, getTextStyle(focused)]}>{route.name}</Text> }}
            />
          ))}
        </Tab.Navigator>
      </View>

    </View>
  )
})
