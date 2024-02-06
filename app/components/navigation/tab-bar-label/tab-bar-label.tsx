import * as React from 'react'
import { memo } from 'react'

import { CustomText } from '@components'
import { darkColors, useTheme } from '@theme'
import { TabItem } from '@constants'

import { styles } from './tab-bar-label.styles'

interface TabBarLabelProps {
  tabItem: TabItem
  focused: boolean
}

const TabBarLabelComponent: React.FunctionComponent<TabBarLabelProps> = (props) => {
  const { isDark, colors } = useTheme()
  const { focused, tabItem } = props
  const isRealDark = tabItem.isDark ?? isDark
  const activeColor = isRealDark ? darkColors.bottomTabNavigatorIconColorActive : colors.bottomTabNavigatorIconColorActive
  const inActiveColor = isRealDark ? darkColors.bottomTabNavigatorIconColorInactive : colors.bottomTabNavigatorIconColorInactive
  const color = focused ? activeColor : inActiveColor

  return <CustomText style={[styles.tabBarLabelStyle, { color }]}>{tabItem.label}</CustomText>
}

export const TabBarLabel = memo(TabBarLabelComponent)
