import * as React from 'react'
import {
  Dimensions,
  InteractionManager,
  Keyboard,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native'
import styles from './lobby-offers.styles'
import { NavigationContainer, useFocusEffect } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useRef } from 'react'
import { palette } from '../../theme/palette'

const Tab = createMaterialTopTabNavigator()

export interface LobbyOffersProps {}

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

  const { width } = Dimensions.get('window')

  return (
    <View style={{ flexGrow: 1 }}>
      <StatusBar barStyle="light-content" translucent={true} backgroundColor={ palette.blue_04} />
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
            initialLayout={{ width: width, height: 43 }}
            tabBarOptions={{
              style: {},
              indicatorStyle: {
                height: 3,
                width: 107,
                backgroundColor: palette.blue_04,
                marginHorizontal: (width / 2 - 107) / 2,
              },
              showIcon: true,
              activeTintColor: palette.blue_04,
              inactiveTintColor: 'grey',
              labelStyle: {
                fontSize: 12,
                lineHeight: 17,
                justifyContent: 'center',
                alignItems: 'center',
              },
              pressColor: 'transparent',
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
