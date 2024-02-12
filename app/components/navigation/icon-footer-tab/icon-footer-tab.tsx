import * as React from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { BottomTabScreens, TabItem } from '@constants'
import { useStores } from '@models'

import { IconFooter } from '../icon-footer/icon-footer'
import { CustomLottieView } from '../../custom-lottie-view'

import { styles } from './icon-footer-tab.styles'

interface IconFooterTabProps {
  tabItem: TabItem
  focused?: boolean
  style?: StyleProp<ViewStyle>
}

export const IconFooterTab: React.FunctionComponent<IconFooterTabProps> = observer((props) => {
  const { tabItem, focused, style } = props
  const { isDark } = useTheme()

  const isRealDark = tabItem.isDark ?? isDark

  const store = useStores()
  const { isAppMinimized } = store
  const currentRouteName = store.NavigationState.currentRouteName
  const playLottie = BottomTabScreens.includes(currentRouteName)

  const showLottie = (focused && tabItem.isLottie && !isAppMinimized && playLottie)

  if (!showLottie) {
    return <IconFooter icon={tabItem.icon} iconActive={tabItem.iconActive} iconInactive={tabItem.iconInactive} active={focused} style={style} size={tabItem.iconSize} isDarkTheme={isRealDark} />
  }

  const lottieIcon = isRealDark ? tabItem.lottieDark : tabItem.lottieLight
  if (!lottieIcon) {
    return null
  }

  return (
    <CustomLottieView
      source={lottieIcon}
      autoPlay={true}
      loop={false}
      speed={tabItem.lottieSpeed || 1}
      style={tabItem.lottieStyle || styles.Lottie}
    />
  )
})
