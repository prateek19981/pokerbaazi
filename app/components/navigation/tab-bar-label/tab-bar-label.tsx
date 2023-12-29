import * as React from 'react'
import { CustomText } from '@components'
import { useTheme } from '@theme'
import { styles } from './tab-bar-label.styles'
import { TabItem } from '@constants'
import { memo } from 'react'

interface TabBarLabelProps {
  tabItem: TabItem
  focused: boolean
}

const TabBarLabelComponent: React.FunctionComponent<TabBarLabelProps> = (props) => {
  const { colors } = useTheme()
  const { focused, tabItem } = props
  const color = focused ? colors.bottomTabNavigatorIconColorActive : colors.bottomTabNavigatorIconColorInactive
  return <CustomText style={[styles.tabBarLabelStyle, { color }]}>{tabItem.label}</CustomText>
}

export const TabBarLabel = memo(TabBarLabelComponent)
