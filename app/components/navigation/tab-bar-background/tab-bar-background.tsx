import * as React from 'react'
import { View } from 'react-native'
import { styles } from './tab-bar-background.styles'
import { useTheme } from '@theme'
import { Device } from '@utils'
import { BlurView } from '@react-native-community/blur'
import { memo } from 'react'

export const lightBlurType = Device.isIOS ? "xlight" : "light"
export const darkBlurType = Device.isIOS ? "extraDark" : "dark"

const TabBarBackgroundComponent: React.FunctionComponent = () => {
  const { colors, isDark } = useTheme()

  return Device.isIOS
    ? <BlurView
        style={styles.tabBarBlurView}
        blurAmount={isDark ? 80 : 10}
        blurType={isDark ? darkBlurType : lightBlurType}
      />
    : <View style={[styles.tabBarNormalView, { backgroundColor: colors.bottomTabNavigatorBackgroundColor }]} />
}

export const TabBarBackground = memo(TabBarBackgroundComponent)
