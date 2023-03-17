import { images } from '@utils'
import React, { FunctionComponent, useEffect, useRef } from 'react'

import { View } from 'react-native'
import { CustomLottieView } from '../custom-lottie-view'
import { CustomImageBackground } from '../custom-native-components'
import { styles } from './nps-tab-bar-icon.style'
import MedalLottie from './assets/nps-medal-animation.json'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

interface NpsTabBarIconProps {}

export const NpsTabBarIcon: FunctionComponent<NpsTabBarIconProps> = observer(() => {
  const store = useStores()
  const medalLottieRef = useRef(null)
  const { isAppMinimized } = store

  useEffect(() => {
    if (!isAppMinimized) {
      medalLottieRef?.current?.play()
    }
  }, [isAppMinimized])

  return (
    <View style={styles.NpsIconContainer}>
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
    </View>
  )
})
