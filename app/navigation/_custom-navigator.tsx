import * as React from 'react'

import { screensEnabled } from 'react-native-screens'

import {
  createNavigatorFactory,
  EventArg,
  StackActions,
  StackActionHelpers,
  StackNavigationState,
  StackRouter,
  TabRouter,
  StackRouterOptions,
  ParamListBase,
  useNavigationBuilder,
} from '@react-navigation/native'

import {
  NativeStackNavigationEventMap,
  NativeStackNavigationOptions,
  NativeStackNavigatorProps,
} from 'react-native-screens/src/native-stack/types'

import NativeStackView from 'react-native-screens/src/native-stack/views/NativeStackView'

const CustomRouter = (options) => {
  const router = StackRouter(options)
  return {
    ...router,
    // getInitialState({ routeNames, routeParamList }) {
    //   console.log('getInitialState: ', routeNames, routeParamList)
    //   return router.getInitialState({ routeNames, routeParamList })
    // },
    // getRehydratedState(partialState, { routeNames, routeParamList }) {
    //   console.log('BEFORE getRehydratedState: ', partialState)
    //   const result = router.getRehydratedState(partialState, { routeNames, routeParamList })
    //   console.log('AFTER getRehydratedState: ', result)
    //   return result
    // },
    // getStateForRouteNamesChange(state, { routeNames, routeParamList }) {
    //   console.log('getStateForRouteNamesChange: ', state, routeNames, routeParamList)
    //   return router.getStateForRouteNamesChange(state, { routeNames, routeParamList })
    // },
    // getStateForRouteFocus(state, key) {
    //   // const index = state.routes.findIndex((route) => route.key === key)
    //   // return (index === -1 || index === state.index) ? state : { ...state, index }
    //   console.log('getStateForRouteFocus: ', key)
    //   return router.getStateForRouteFocus(state, key)
    // },
    // getStateForRouteNamesChange(state, { routeNames, routeParamList }) {
    //   console.log('getStateForRouteNamesChange: ', routeNames, routeParamList)
    //   return router.getStateForRouteFocus(state, { routeNames, routeParamList })
    // },
    getStateForAction(state, action, options) {
      // console.log('getStateForAction: ', action)
      // return router.getStateForAction(state, action, options)
      // const { routeParamList } = options
      // const result = router.getStateForAction(state, action, options)
      //
      // if (result && action.type === 'NAVIGATE') {
      //
      //   const tableRoute = 'PokerTableMain'
      //   const tableOldIndex = state.routes.findIndex(route => route.name === tableRoute)
      //   const tableNewIndex = result.routes.findIndex(route => route.name === tableRoute)
      //
      //   if (tableOldIndex !== -1 && tableNewIndex === -1) {
      //     result.routes.push(state.routes[tableOldIndex])
      //   }
      //
      //   // console.log('state: ', state)
      //   // console.log('tableOldIndex: ', tableOldIndex)
      //   // console.log('tableNewIndex: ', tableNewIndex)
      //   console.log('before: ', JSON.stringify(state.routes.map(route => route.name)), state.index)
      //   console.log('result: ', JSON.stringify(result.routes.map(route => route.name)), result.index)
      //   console.log(' ')
      //
      // }
      //
      // return result

      if (action.type === 'NAVIGATE') {

        console.log('NAVIGATE::getStateForAction: ', state, action, options)

        const persistingRoutes = ['PokerTableMain', 'LobbyNavigator']

        const oldScreenName = state.routes[state.index].name
        const newScreenName = action.payload.name
        const newScreenIndex = state.routes.findIndex(route => route.name === newScreenName)

        // If the screen we are leaving should persist...
        // And the screen we navigate to is already in the stack...
        if (persistingRoutes.includes(oldScreenName) && newScreenIndex >= 0) {
          console.log('before: ', JSON.stringify(state.routes.map(route => route.key)), state.index)
          const routesCount = state.routes.length
          const movingRoute = state.routes.splice(newScreenIndex, 1)
          const result = { ...state, routes: [...state.routes, ...movingRoute], index: routesCount - 1 }

          console.log('result: ', JSON.stringify(result.routes.map(route => route.key)), result.index)
          console.log(' ')

          return result
        }

      }

      return router.getStateForAction(state, action, options)
    },
  }
}

function NativeStackNavigator({ initialRouteName, children, screenOptions, ...rest }: NativeStackNavigatorProps) {

  if (!screensEnabled())
    throw new Error('Native stack is only available if React Native Screens is enabled.')

  const { state, descriptors, navigation } = useNavigationBuilder<
    StackNavigationState<ParamListBase>,
    StackRouterOptions,
    StackActionHelpers<ParamListBase>,
    NativeStackNavigationOptions,
    NativeStackNavigationEventMap
  >(CustomRouter, { // May use StackRouter here, which is the default
    initialRouteName,
    children,
    screenOptions,
  })

  return (
    <NativeStackView
      {...rest}
      state={state}
      navigation={navigation}
      descriptors={descriptors}
    />
  )
}

export default createNavigatorFactory<
  StackNavigationState<ParamListBase>,
  NativeStackNavigationOptions,
  NativeStackNavigationEventMap,
  typeof NativeStackNavigator
>(NativeStackNavigator)
