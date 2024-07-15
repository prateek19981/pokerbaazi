import { images } from '@utils'
import React, { FunctionComponent, useEffect, useMemo, useRef } from 'react'

import { CustomLottieView } from '../../custom-lottie-view'
import { CustomImageBackground } from '../../custom-native-components'
import { styles } from './tab-bar-icon-nps.style'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import MedalLottie from './assets/nps-medal-animation.json'

const ACTIVE_SCREENS = ['Home', 'Referral', 'Cashier', 'More']

interface NpsTabBarIconProps {}

export const TabBarIconNps: FunctionComponent<NpsTabBarIconProps> = observer(() => {
  const store = useStores()
  const medalLottieRef = useRef(null)
  const { isAppMinimized } = store

  const currentRouteName = store.NavigationState.currentRouteName
  const playLottie = ACTIVE_SCREENS.includes(currentRouteName)

  useEffect(() => {
    if (playLottie && !isAppMinimized) {
      medalLottieRef.current?.play()
    } else {
      medalLottieRef.current?.pause()
      medalLottieRef.current?.reset()
    }
  }, [isAppMinimized, playLottie])

  return useMemo(() => {
    return (
      <CustomImageBackground source={images['image_nps_bottom_icon']} style={styles.NpsBackgroundImage} contentFit={'contain'}>
        <CustomLottieView
          ref={medalLottieRef}
          style={styles.MedalAnimation}
          source={MedalLottie}
          resizeMode={'contain'}
          loop={true}
          autoPlay={true}
        />
      </CustomImageBackground>
    )
  }, [])
})
