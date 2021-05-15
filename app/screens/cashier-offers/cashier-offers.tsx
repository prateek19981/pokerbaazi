import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { styles } from './cashier-offers.styles'
import { AllOffersList, MYOffersList } from './offer-components'
import { colors } from '@theme'
import { BetterInput, ScreenHeader } from '@components'

import { useStores } from '@models'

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

  /* comment these line to overcome the code clearing issue on add cash */

  // useEffect(() => {
  //   return () => {
  //     // if (goBackRoute === 'Cashier')
  //       // updateAppliedDepositCode(null)
  //   }
  // }, [])

  const [coupanCode, updateCoupanCode] = useState('')

  const keyboardHandler = () => {
    Keyboard.dismiss()
  }

  const AllOffers = () => {
    return (
      <ScrollView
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
        component: AllOffersList,
      },
      {
        name: 'MY OFFERS',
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
    <View style={styles.Container}>
      <ScreenHeader title={'Offers'} />
      {/* Enter Coupon View */}
      <View style={styles.TopContainer}>
        <View style={styles.InputContainer}>
          <BetterInput
            placeholder={'Enter Coupon Code'}
            isAnimationRequired={false}
            autoFocus={false}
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
            lazy: true
          }}
        >
          {tabs.map(({ ...el }) => (
            <Tab.Screen key={el.name} {...el} />
          ))}
        </Tab.Navigator>
      </View>
    </View>
  )
})
