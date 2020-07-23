import * as React from 'react'
// import { observer } from 'mobx-react-lite'
import {
  Dimensions,
  InteractionManager,
  Keyboard,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
  ViewStyle,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { LoginHeader } from '../../components'
import styles from './lobby-offers.styles'
import CardView from 'react-native-cardview'
import { NavigationContainer, useFocusEffect, useNavigation } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useRef, useState } from 'react'
import { Color } from '../../utils/colors'

const Tab = createMaterialTopTabNavigator()

export interface LobbyOffersProps {}

export const LobbyOffers: React.FunctionComponent<LobbyOffersProps> = (props => {
  // const { someStore } = useStores()
  const navigation = useNavigation()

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

  function AllOffers(props) {
    return (
      <ScrollView
        onStartShouldSetResponder={() => {
          keyboardHandler()
          return true
        }}
      ></ScrollView>
    )
  }

  function MyOffers(props) {
    return (
      <ScrollView
        onStartShouldSetResponder={() => {
          keyboardHandler()
          return true
        }}
      ></ScrollView>
    )
  }

  const [couponCode, setCouponCode] = useState('')
  const { width } = Dimensions.get('window')
  // const headerHeight = 44 + insets.top

  return (
    <View style={{ flexGrow: 1 }}>
      <StatusBar barStyle="light-content" translucent={true} backgroundColor={Color.BLUE_04} />
      {/*<LoginHeader*/}
      {/*  title={'Offers'}*/}
      {/*  navigation={navigation}*/}
      {/*  style={{*/}
      {/*    zIndex: 1010,*/}
      {/*    elevation: 100,*/}
      {/*  }}*/}
      {/*/>*/}
      <View
        style={styles.TopContainer}
        onStartShouldSetResponder={e => {
          keyboardHandler()
          return true
        }}
      >
        <View style={styles.InputContainer}>
          <TextInput
            placeholder={'Enter Coupon Code'}
            style={styles.CouponInputText}
            onChangeText={text => setCouponCode(text)}
            ref={couponRef}
            returnKeyType={'done'}
          />
          <Text style={styles.ApplyText}>APPLY</Text>
        </View>
      </View>
      <View style={styles.TabsContainer}>
        {/*<CardView style={styles.TabsShadowContainer} cardElevation={8}>*/}
        <NavigationContainer independent={true}>
          <Tab.Navigator
            initialLayout={{ width: width, height: 43 }}
            tabBarOptions={{
              style: {},
              indicatorStyle: {
                height: 3,
                width: 107,
                backgroundColor: Color.BLUE_04,
                marginHorizontal: (width / 2 - 107) / 2,
              },
              showIcon: true,
              activeTintColor: Color.BLUE_04,
              inactiveTintColor: 'grey',
              labelStyle: {
                fontSize: 12,
                lineHeight: 17,
                fontFamily: 'FiraSans-Medium',
                justifyContent: 'center',
                alignItems: 'center',
              },
              pressColor: 'transparent',
              // upperCaseLabel: false,
            }}
          >
            <Tab.Screen
              name="All Offers"
              component={AllOffers}
              // initialParams={{ handler: keyboardHandler }}
            />
            <Tab.Screen
              name="My Offers"
              component={MyOffers}
              // initialParams={{ handler: keyboardHandler }}
            />
          </Tab.Navigator>
        </NavigationContainer>
        {/*</CardView>*/}
      </View>
    </View>
  )
})
