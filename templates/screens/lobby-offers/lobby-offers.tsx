import * as React from 'react'
import { useRef } from 'react'
import { InteractionManager, Keyboard, ScrollView, StatusBar, Text, TextInput, View } from 'react-native'
import styles from './lobby-offers.styles'
import { NavigationContainer, useFocusEffect } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '../../../app/theme'

const Tab = createMaterialTopTabNavigator()

export interface LobbyOffersProps {
}

export const LobbyOffers: React.FunctionComponent<LobbyOffersProps> = (() => {
  const couponRef = useRef(null)

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        couponRef.current.focus()
      })

      return () => task.cancel()
    }, []),
  )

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

  return (
    <View style={styles.Container}>
      <StatusBar barStyle="light-content" translucent={true} backgroundColor={colors.palette.blue_04}/>
      <View
        style={styles.TopContainer}
        onStartShouldSetResponder={() => {
          keyboardHandler()
          return true
        }}
      >
        <View style={styles.InputContainer}>
          <TextInput
            placeholder={'Enter Coupon Code'}
            style={styles.CouponInputText}
            onChangeText={text => console.warn(text)}
            ref={couponRef}
            returnKeyType={'done'}
          />
          <Text style={styles.ApplyText}>APPLY</Text>
        </View>
      </View>
      <View style={styles.TabsContainer}>
        <NavigationContainer independent={true}>
          <Tab.Navigator
            initialLayout={styles.InitialLayout}
            tabBarOptions={{
              indicatorStyle: styles.IndicatorStyle,
              showIcon: true,
              activeTintColor: colors.palette.blue_04,
              inactiveTintColor: 'grey',
              labelStyle: styles.LabelStyle,
              pressColor: colors.palette.transparent,
            }}
          >
            <Tab.Screen
              name="All Offers"
              component={AllOffers}
            />
            <Tab.Screen
              name="My Offers"
              component={MyOffers}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </View>
    </View>
  )
})
