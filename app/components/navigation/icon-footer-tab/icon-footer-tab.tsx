import * as React from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { IconFooter } from '../icon-footer/icon-footer'
import { CustomLottieView } from '../../custom-lottie-view'
import { styles } from './icon-footer-tab.styles'
import { useTheme } from '@theme'
import { BottomTabScreens, FooterTabsMain, TabItem } from '@constants'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Lotties } from '@assets'

interface IconFooterTabProps {
  tabItem: TabItem
  focused?: boolean
  style?: StyleProp<ViewStyle>
  isLottie?: boolean
}

export const IconFooterTab: React.FunctionComponent<IconFooterTabProps> = observer((props) => {
  const { tabItem, focused, style, isLottie = false } = props
  const { isDark } = useTheme()

  const isRealDark = [FooterTabsMain.PokerTV.key, FooterTabsMain.PokerShots.key].includes(tabItem.key) || isDark

  const store = useStores()
  const { isAppMinimized } = store
  const currentRouteName = store.NavigationState.currentRouteName
  const playLottie = BottomTabScreens.includes(currentRouteName)

  const showLottie = (focused && isLottie && !isAppMinimized && playLottie)

  if (!showLottie) {
    if (tabItem.key === FooterTabsMain.PokerTV.key) {
      return <IconFooter icon={tabItem.icon} active={focused} style={style} size={23} isDarkTheme={isRealDark} />
    }
    return <IconFooter icon={tabItem.icon} active={focused} style={style} isDarkTheme={isRealDark} />
  }

  let lottieIcon
  let lottieStyle = styles.Lottie
  let lottieSpeed = 1
  switch (tabItem.key) {
    case FooterTabsMain.Home.key:
      lottieIcon = isRealDark ? Lotties.FooterHomeDark : Lotties.FooterHomeLight
      lottieSpeed = 1.7
      lottieStyle = styles.LottieHome
      break
    case FooterTabsMain.More.key:
      lottieIcon = isRealDark ? Lotties.FooterMenuDark : Lotties.FooterMenuLight
      lottieStyle = styles.LottieMore
      lottieSpeed = 4
      break
    case FooterTabsMain.Cashier.key:
      lottieIcon = isRealDark ? Lotties.FooterCashierDark : Lotties.FooterCashierLight
      lottieStyle = styles.LottieCashier
      lottieSpeed = 2
      break
    case FooterTabsMain.Referral.key:
      lottieIcon = Lotties.FooterRefer
      lottieStyle = styles.LottieReferral
      lottieSpeed = 1.5
      break
    case FooterTabsMain.PokerTV.key:
      lottieIcon = Lotties.FooterPokerTv
      lottieStyle = styles.LottiePokerTv
      lottieSpeed = 2.2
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
