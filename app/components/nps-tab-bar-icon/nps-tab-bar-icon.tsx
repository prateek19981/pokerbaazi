import React, { FunctionComponent, useEffect, useMemo, useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { images } from '@utils'
import { useStores } from '@models'

import { CustomLottieView } from '../custom-lottie-view'
import { CustomImageBackground } from '../custom-native-components'
import { styles } from './nps-tab-bar-icon.styles'
import MedalLottie from './assets/nps-medal-animation.json'

interface NpsTabBarIconProps {}

const ACTIVE_SCREENS = ['Home', 'Referral', 'Cashier', 'More']

export const NpsTabBarIcon: FunctionComponent<NpsTabBarIconProps> = observer(() => {
  const store = useStores()
  const medalLottieRef = useRef(null)

  const currentRouteName = store.NavigationState.currentRouteName
  const playLottie = ACTIVE_SCREENS.includes(currentRouteName)

  useEffect(() => {
    if (playLottie) {
      medalLottieRef?.current?.play()
    } else {
      medalLottieRef?.current?.pause()
      medalLottieRef?.current?.reset()
    }
  }, [playLottie])

  return useMemo(() => {
    return (
      <CustomImageBackground source={images['image_nps_bottom_icon']} style={styles.NpsBackgroundImage} resizeMode={'contain'}>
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
