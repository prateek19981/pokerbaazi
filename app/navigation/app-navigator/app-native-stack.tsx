import * as React from 'react'

import {
  EventArg,
  StackActions,
  useNavigationBuilder,
  createNavigatorFactory,
  StackNavigationState,
  ParamListBase,
  StackRouter,
  StackRouterOptions,
  StackActionHelpers,
} from '@react-navigation/native'

import type {
  NativeStackNavigationEventMap,
  NativeStackNavigationOptions,
  NativeStackNavigatorProps,
} from '../../../node_modules/@react-navigation/native-stack/src/types'

import NativeStackView from '../../../node_modules/@react-navigation/native-stack/src/views/NativeStackView'

const AppNativeStackRouter = (options: StackRouterOptions) => {

  const router = StackRouter(options)

  return {

    ...router,

    getStateForAction(state, action, options) {

      const routes = [...state.routes]

      if (action.type === 'NAVIGATE') {

        const pokerTableMainIndex = state.routes.findIndex(s => s.name === 'PokerTableMain')
        const isPokerTableMainActive = pokerTableMainIndex === state.index
        const isPokerTableMainCached = pokerTableMainIndex === 0
        const isPokerTableMainRendered = pokerTableMainIndex >= 0

        // console.log('routes: ', routes, pokerTableMainIndex)

        if (isPokerTableMainActive && action.payload.name !== 'PokerTableMain') {
          routes.unshift(routes.pop())
          // console.log('CACHE: ', routes.map(r => r.name))
        }

        if (isPokerTableMainCached && action.payload.name === 'PokerTableMain') {
          routes.push(routes.shift())
          // console.log('ACTIVATE: ', routes.map(r => r.name))
        }

        if (!isPokerTableMainRendered && action.payload.name === 'HomeNavigator') {
          routes.unshift({ name: 'PokerTableMain', key: 'PokerTableMain' })
          // console.log('PRELOAD: ', routes.map(r => r.name))
        }

        if (isPokerTableMainRendered && (action.payload.name === 'GuestStack' || action.payload.name === 'AppDebug')) {
          routes.splice(pokerTableMainIndex, 1)
          // console.log('UNLOAD: ', routes.map(r => r.name))
        }

      }

      return router.getStateForAction({ ...state, routes, index: routes.length - 1 }, action, options)

    },

  }
}

function AppNativeStackNavigator({
  id,
  initialRouteName,
  children,
  screenListeners,
  screenOptions,
  ...rest
}: NativeStackNavigatorProps) {

  const { state, descriptors, navigation, NavigationContent } =
    useNavigationBuilder<
      StackNavigationState<ParamListBase>,
      StackRouterOptions,
      StackActionHelpers<ParamListBase>,
      NativeStackNavigationOptions,
      NativeStackNavigationEventMap
    >(AppNativeStackRouter, {
      id,
      initialRouteName,
      children,
      screenListeners,
      screenOptions,
    })

  React.useEffect(
    () =>
      // @ts-expect-error: there may not be a tab navigator in parent
      navigation?.addListener?.('tabPress', (e: any) => {
        const isFocused = navigation.isFocused()

        // Run the operation in the next frame so we're sure all listeners have been run
        // This is necessary to know if preventDefault() has been called
        requestAnimationFrame(() => {
          if (
            state.index > 0 &&
            isFocused &&
            !(e as EventArg<'tabPress', true>).defaultPrevented
          ) {
            // When user taps on already focused tab and we're inside the tab,
            // reset the stack to replicate native behaviour
            navigation.dispatch({
              ...StackActions.popToTop(),
              target: state.key,
            })
          }
        })
      }),
    [navigation, state.index, state.key]
  )

  return (
    <NavigationContent>
      <NativeStackView
        {...rest}
        state={state}
        navigation={navigation}
        descriptors={descriptors}
      />
    </NavigationContent>
  )
}

export const createAppNativeStackNavigator = createNavigatorFactory<
  StackNavigationState<ParamListBase>,
  NativeStackNavigationOptions,
  NativeStackNavigationEventMap,
  typeof AppNativeStackNavigator
>(AppNativeStackNavigator)
