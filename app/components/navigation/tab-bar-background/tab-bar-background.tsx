import * as React from 'react'
import { memo } from 'react'
import { View } from 'react-native'
import { BlurView } from '@react-native-community/blur'

import { colors, darkBlurType, darkColors, lightBlurType, useTheme } from '@theme'
import { CustomImage } from '@components'
import { Device } from '@utils'
import { TabItem } from '@constants'

import { styles } from './tab-bar-background.styles'
import { useStores } from '@models'
import { getImage } from '@assets'

interface TabBarBackgroundProps {
  tabItem: TabItem
}

const TabBarBackgroundComponent: React.FunctionComponent<TabBarBackgroundProps> = (props) => {
  const { isDark } = useTheme()
  const store = useStores()
  const { tabItem } = props
  const { isRound } = store.AppStaticConfigStore.bottomTabsDesignConfigV2
  React.useEffect(() => {
    store.NPSStore.setActiveTabData(tabItem)
  }, [tabItem])
  const isRealDark = tabItem.isDark ?? isDark
  const backgroundColor = isRealDark
    ? darkColors.bottomTabNavigatorBackgroundColor
    : colors.bottomTabNavigatorBackgroundColor

  if (!Device.isFree && isRound) {
    return (
      <View style={[styles.tabBarNormalView, { backgroundColor }]}>
        <CustomImage
          source={isRealDark ? getImage('image_nps_bottom_icon_dark') : getImage('image_nps_bottom_icon_light')}
          style={styles.NpsTopNotch}
        />
      </View>
    )
  }

  return Device.isIOS
    ? (
      <BlurView
        style={styles.tabBarBlurView}
        blurAmount={isRealDark ? 20 : 10}
        blurType={isRealDark ? darkBlurType : lightBlurType}
      />
    )
    : (
      <View style={[styles.tabBarNormalView, { backgroundColor }]} />
    )
}

export const TabBarBackground = memo(TabBarBackgroundComponent)
