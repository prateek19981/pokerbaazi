import React from 'react'
import { Header } from 'react-native-elements'
import { DrawerActions, StackActions } from '@react-navigation/native'

export const StoryHeader = ({ navigation, title }) =>
  <Header
    rightComponent={{
      icon: 'menu',
      color: '#fff',
      onPress: () => {
        navigation.dispatch(DrawerActions.openDrawer())
      },
    }}
    leftComponent={{
      icon: 'arrow-back',
      color: '#fff',
      onPress: () => {
        navigation.dispatch(StackActions.popToTop())
      },
    }}
    centerComponent={{ text: title, style: { color: '#fff' } }}
  />
