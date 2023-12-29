import React, { FunctionComponent, memo } from 'react'

import { Device } from '@utils'

import { CustomLottieView } from '../../custom-lottie-view'
import { styles } from './tab-bar-icon-free-games.style'
import { BlurView } from '@react-native-community/blur'
import { lightBlurType } from '@components'
import { View } from 'react-native'
import { colors } from '@theme'
import FreeGameLottie from './assets/school-free-game-footer.json'

interface TabBarIconFreeGamesProps {
  focused: boolean
}

const TabBarIconFreeGamesComponent: FunctionComponent<TabBarIconFreeGamesProps> = (props) => {
  const { focused } = props

  if (Device.isIOS && !focused) {
    return (
      <BlurView
        blurRadius={10}
        blurAmount={80}
        blurType={lightBlurType}
        style={styles.SchoolFreeGames}
      >
        <CustomLottieView loop={true} autoPlay source={FreeGameLottie} style={styles.SchoolFreeGamesLottie} />
      </BlurView>
    )
  } else {
    return (
      <View style={[styles.SchoolFreeGames, { backgroundColor: focused ? colors.palette.blueF4 : colors.palette.white75 }]}>
        <CustomLottieView loop={!focused} autoPlay source={FreeGameLottie} style={styles.SchoolFreeGamesLottie} />
      </View>
    )
  }
}

export const TabBarIconFreeGames = memo(TabBarIconFreeGamesComponent)
