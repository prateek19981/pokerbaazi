import * as React from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { IconFooter } from '../icon-footer/icon-footer'
import { CustomLottieView } from '../../custom-lottie-view'
import { styles } from './icon-footer-tab.styles'
import { useTheme } from '@theme'
import { BottomTabScreens, FooterTabsMain, TabItem } from '@constants'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

interface IconFooterTabProps {
  tabItem: TabItem
  focused?: boolean
  style?: StyleProp<ViewStyle>
  isLottie?: boolean
}

export const IconFooterTab: React.FunctionComponent<IconFooterTabProps> = observer((props) => {
  const { tabItem, focused, style, isLottie = false } = props
  const { isDark } = useTheme()

  const store = useStores()
  const { isAppMinimized } = store
  const currentRouteName = store.NavigationState.currentRouteName
  const playLottie = BottomTabScreens.includes(currentRouteName)

  const showLottie = (focused && isLottie && !isAppMinimized && playLottie)

  if (!showLottie) {
    return <IconFooter icon={tabItem.icon} active={focused} style={style} />
  }

  let lottieIcon
  let lottieStyle = styles.Lottie
  let lottieSpeed = 1
  switch (tabItem.key) {
    case FooterTabsMain.Home.key:
      lottieIcon = isDark ? require('./assets/footer-home-dark.json') : require('./assets/footer-home-light.json')
      lottieSpeed = 1.7
      break
    case FooterTabsMain.More.key:
      lottieIcon = isDark ? require('./assets/footer-menu-dark.json') : require('./assets/footer-menu-light.json')
      lottieStyle = styles.LottieMore
      lottieSpeed = 4
      break
    case FooterTabsMain.Cashier.key:
      lottieIcon = isDark ? require('./assets/footer-cashier-dark.json') : require('./assets/footer-cashier-light.json')
      lottieStyle = styles.LottieCashier
      lottieSpeed = 2
      break
    case FooterTabsMain.Referral.key:
      lottieIcon = require('./assets/footer-refer.json')
      lottieStyle = styles.LottieReferral
      lottieSpeed = 1.5
  }

  if (!lottieIcon) {
    return null
  }

  return (
    <CustomLottieView
      source={lottieIcon}
      autoPlay={true}
      loop={false}
      speed={lottieSpeed}
      style={lottieStyle}
    />
  )
})
