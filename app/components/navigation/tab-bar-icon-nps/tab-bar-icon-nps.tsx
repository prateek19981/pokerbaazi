import React, { FunctionComponent, useEffect, useMemo, useRef } from 'react'

import { CustomLottieView } from '../../custom-lottie-view'
import { CustomView } from '@components'
import { styles } from './tab-bar-icon-nps.style'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { colors, darkColors, useTheme } from '@theme'
import { TabItem } from '@constants'

interface NpsTabBarIconProps {
  tabItem?: TabItem
  focused?: boolean
}

export const TabBarIconNps: FunctionComponent<NpsTabBarIconProps> = observer((props) => {
  const { tabItem, focused } = props
  const { isDark } = useTheme()
  const store = useStores()
  const medalLottieRef = useRef(null)
  const { isAppMinimized } = store
  const activeTabData = store.NPSStore.activeTabData

  const isRealDark = activeTabData?.isDark ?? isDark
  const autoPlay = isRealDark ? focused : activeTabData?.key === 'home'

  const backgroundColor = isRealDark ? darkColors.bottomTabNavigatorBackgroundColor : colors.bottomTabNavigatorBackgroundColor
  const lottieIcon = focused ? tabItem.lottieDark : tabItem.lottieLight

  useEffect(() => {
    if (autoPlay && !isAppMinimized) {
      medalLottieRef.current?.play()
    } else {
      medalLottieRef.current?.pause()
      medalLottieRef.current?.reset()
    }
  }, [isAppMinimized, autoPlay])

  return useMemo(() => (
    <CustomView style={focused ? styles.MedalAnimationParentWithoutBorder : styles.MedalAnimationParent}>
      <CustomLottieView
        ref={medalLottieRef}
        style={styles.MedalAnimation}
        source={lottieIcon}
        resizeMode={'contain'}
        loop={false}
        autoPlay={autoPlay}
      />
    </CustomView>
  ), [backgroundColor, focused, autoPlay])
})
