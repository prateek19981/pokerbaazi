import * as React from 'react'
import { View } from 'react-native'
import { styles } from './tab-bar-background.styles'
import { colors, darkColors, useTheme } from '@theme'
import { Device } from '@utils'
import { BlurView } from '@react-native-community/blur'
import { memo } from 'react'
import { FooterTabsMain, TabItem } from '@constants'

export const lightBlurType = Device.isIOS ? "xlight" : "light"
export const darkBlurType = Device.isIOS ? "extraDark" : "dark"

interface TabBarBackgroundProps {
  tabItem: TabItem
}

const TabBarBackgroundComponent: React.FunctionComponent<TabBarBackgroundProps> = (props) => {
  const { isDark } = useTheme()

  const { tabItem } = props
  const isRealDark = [FooterTabsMain.PokerTV.key, FooterTabsMain.PokerShots.key].includes(tabItem.key) || isDark
  const backgroundColor = isRealDark ? darkColors.bottomTabNavigatorBackgroundColor : colors.bottomTabNavigatorBackgroundColor

  return Device.isIOS
    ? <BlurView
        style={styles.tabBarBlurView}
        blurAmount={isRealDark ? 80 : 10}
        blurType={isRealDark ? darkBlurType : lightBlurType}
      />
    : <View style={[styles.tabBarNormalView, { backgroundColor }]} />
}

export const TabBarBackground = memo(TabBarBackgroundComponent)
