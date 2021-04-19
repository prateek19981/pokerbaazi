import React, { useRef, useEffect, useMemo, useState } from 'react'
import {
  InteractionManager,
  Keyboard,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './cashier-offers.styles'
import { AllOffersList, MYOffersList } from './offer-components'
import { NavigationContainer, useFocusEffect, useNavigation } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '../../../app/theme'
import { BetterInput, LoadProgress, Placeholder, ScreenHeader } from '@components'
import Svg, { Defs, Rect, LinearGradient, Stop, Ellipse } from 'react-native-svg'
import { useStores } from '@models'
import { types, getSnapshot } from 'mobx-state-tree'
import { Details, Entries } from '../home-tourney-details/components'
import { observer } from 'mobx-react-lite'
import { Device } from '../../utils/device'

const Tab = createMaterialTopTabNavigator()
const BUTTON_ACTIVE_OPACITY = 0.6

export interface LobbyOffersProps {
  route
}

export const CashierOffers: React.FunctionComponent<LobbyOffersProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const couponRef = useRef(null)
  const rootStore = useStores()
  const { updateAppliedDepositCode } = rootStore.PaymentStore
  const { personalInformation } = rootStore.UserStore
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  // useFocusEffect(
  //   React.useCallback(() => {
  //     const task = InteractionManager.runAfterInteractions(() => {
  //       // couponRef.current.focus()
  //     })
  //
  //     return () => task.cancel()
  //   }, []),
  // )
  //

  useEffect(() => {
    return () => {
      // resetting applied deposit code on unmount
      if (goBackRoute === 'Cashier')
        updateAppliedDepositCode(null)
    }
  }, [])

  const [coupanCode, updateCoupanCode] = useState('')

  const keyboardHandler = () => {
    Keyboard.dismiss()
  }

  const AllOffers = () => {
    return (
      <ScrollView
        // contentContainerStyle={{flexGrow:1}}
        onStartShouldSetResponder={() => {
          keyboardHandler()
          return true
        }}
      />
    )
  }

  const MyOffers = () => {
    return (
      <ScrollView
        onStartShouldSetResponder={() => {
          keyboardHandler()
          return true
        }}
      />
    )
  }
  const tabs = useMemo(
    () => [
      {
        name: 'ALL OFFERS',
        // icon: gameCardsIcon,
        component: AllOffersList,
      },
      {
        name: 'MY OFFERS',
        // icon: userIcon,
        component: MYOffersList,
      },
    ],
    [],
  )

  const onChangeHandler = (text) => {
    updateCoupanCode(text)
  }

  const applyForCoupan = () => {
    if (coupanCode) {
      updateAppliedDepositCode(coupanCode)
      if (personalInformation.firstName && personalInformation.firstName !== 'none') {
        navigation.navigate('CashierAddCash', { coupanApplied: true })
      } else {
        navigation.navigate('CashierAddName')
      }
    }
  }

  return (
    // <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
    <View style={styles.Container}>

      <ScreenHeader title={'Offers'} />
      {/* Enter Coupon View */}
      <View
        style={styles.TopContainer}
      >
        <View style={styles.InputContainer}>
          <BetterInput
            placeholder={'Enter Coupon Code'}
            isAnimationRequired={false}
            autoFocus={false}
            // placeholderY={null}
            containerStyle={{ flex: 1, borderBottom: 0 }}
            isUnderline={false}
            onChangeText={text => onChangeHandler(text)}
            ref={couponRef}
            value={coupanCode}
            returnKeyType={'done'}
          />
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            style={styles.ForgotPasswordView}
            onPress={() => applyForCoupan()}
          >
            <Text style={styles.ApplyText}>APPLY</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.TabsContainer}>
        <Tab.Navigator
          initialLayout={styles.InitialLayout}
          screenOptions={{
            tabBarIndicatorStyle: styles.IndicatorStyle,
            tabBarActiveTintColor: colors.palette.blue04,
            tabBarInactiveTintColor: colors.palette.grey9E,
            tabBarLabelStyle: styles.LabelStyle,
            tabBarPressColor: colors.palette.transparent,
          }}
        >
          {tabs.map(({ ...el }) => (
            <Tab.Screen
              key={el.name}

              {...el}
            />
          ))}
        </Tab.Navigator>
      </View>

    </View>
    // </SafeAreaView>
  )
})
