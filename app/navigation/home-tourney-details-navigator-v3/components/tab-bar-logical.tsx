import { TourneyDetailsTabName } from '@constants'
import { MaterialTopTabBarProps } from '@react-navigation/material-top-tabs/lib/typescript/src/types'
import { forwardRef, Ref, useEffect, useImperativeHandle } from 'react'

export interface ITabBarLogicalRef {
  onPress: (routeName: TourneyDetailsTabName) => void
}

interface ITabBarLogical extends MaterialTopTabBarProps {
  setSelectedIndex?: (index: number) => void
}

export const TabBarLogical = forwardRef((props: ITabBarLogical, ref: Ref<ITabBarLogicalRef>) => {
  const { state, setSelectedIndex, navigation } = props

  useEffect(() => {
    if (state?.index >= 0) {
      setSelectedIndex?.(state.index)
    }
  }, [state?.index, setSelectedIndex])

  const onPress = (routeName: TourneyDetailsTabName): void => {
    const route = state.routes.find((navigationRoute) => navigationRoute.name === routeName)
    const isFocused = state.key === route?.key

    if (route) {
      const event = navigation.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true
      })

      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(route.name, route.params)
      }
    }
  }

  useImperativeHandle(ref, () => ({ onPress }))

  return null
})
