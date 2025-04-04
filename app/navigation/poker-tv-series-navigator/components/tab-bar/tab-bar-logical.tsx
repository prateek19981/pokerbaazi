import { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { MaterialTopTabBarProps } from '@react-navigation/material-top-tabs'
import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react'

export interface TabBarLogicalRef {
  onPress: (routeName: 'VideosSeries' | 'ShortsSeries') => void
}
interface ExtendedProps {
  setSelectedIndex?: React.Dispatch<React.SetStateAction<number>>
}
export const TabBarLogical = forwardRef<TabBarLogicalRef, ExtendedProps & BottomTabBarProps>((props, ref) => {
  const { state, setSelectedIndex, navigation } = props || {}
  useEffect(() => {
    if (state?.index >= 0) {
      setSelectedIndex?.(state.index)
    }
  }, [state?.index, setSelectedIndex])

  const onPress = (routeName: 'VideosSeries' | 'ShortsSeries'): void => {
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
