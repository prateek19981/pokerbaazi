import * as styles from '../app-navigator/app-navigator.styles'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { getScreen } from '@screens'

const AppLaunchStack = createNativeStackNavigator()

export const AppLaunchStackNavigator = (props) => {
  return (
    <AppLaunchStack.Navigator screenOptions={{ headerShown: false, gestureEnabled: false, fullScreenGestureEnabled: false }} {...props}>
      <AppLaunchStack.Screen name="AppLaunchMain" getComponent={() => getScreen('AppLaunchMain')} options={styles.mainScreenConfig} />
      <AppLaunchStack.Screen name="AppLaunchMaintenance" getComponent={() => getScreen('AppLaunchMaintenance')} options={styles.mainScreenConfig} />
      <AppLaunchStack.Screen name="AppLaunchNetworkError" getComponent={() => getScreen('AppLaunchNetworkError')} options={styles.mainScreenConfig} />
    </AppLaunchStack.Navigator>
  )
}
