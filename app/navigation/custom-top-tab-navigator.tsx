import * as React from 'react'
import { useNavigationBuilder, createNavigatorFactory, TabRouter, } from '@react-navigation/native'
import { BottomTabView } from '@react-navigation/bottom-tabs'
import { createMaterialTopTabNavigator, MaterialTopTabView } from '@react-navigation/material-top-tabs'
import { Value } from 'react-native-reanimated'
import { useEffect, useRef } from 'react'
import { isNumber } from '@utils'

const Tab = createMaterialTopTabNavigator()

const CustomTopTabNavigator = (props) => {
  const { initialRouteName, backBehavior, children, screenOptions, timingConfig, ...rest } = props
  const duration = isNumber(timingConfig?.duration) ? timingConfig?.duration : -1
  const animatedDuration = useRef(new Value(duration)).current
  useEffect(() => { (duration !== -1) && animatedDuration.setValue(duration) }, [duration])

  const CustomTopTabNavigatorRouter = options => {
    const router = TabRouter(options)

    return {
      ...router,
      getStateForAction(state, action, options) {
        switch (action.type) {
          case 'NAVIGATE': {
            if (action.payload.params?.disableAnimation) {
              animatedDuration.setValue(0)
            } else {
              animatedDuration.setValue(duration)
            }
            return router.getStateForAction(state, action, options)
          }
          default:
            return router.getStateForAction(state, action, options)
        }
      },
    }
  }

  const { state, descriptors, navigation } = useNavigationBuilder(CustomTopTabNavigatorRouter, {
    initialRouteName,
    backBehavior,
    children,
    screenOptions,
    animatedDuration
  })

  return (
    <MaterialTopTabView
      {...rest}
      timingConfig={{ animatedDuration }}
      state={state}
      navigation={navigation}
      descriptors={descriptors}
    />
  )
}

export const createCustomTopTabNavigator = createNavigatorFactory(CustomTopTabNavigator)
