import { FunctionComponent, useEffect } from 'react'
import { View } from 'react-native'
import React, { observer } from 'mobx-react-lite'
import { styles } from './showdown-hands.styles'
import { CustomImageBackground, CustomText, ReanimatedCustomImage } from '@components'
import { animateTiming, images, convertNumberToCommasKLC } from '@utils'
import { translate } from '@translate'
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { useStores } from '@models'
import { TEXT_SIZE_THRESHOLD } from '@constants'

interface BadBeatShowdownHandsProps {
  handleContinueAnimation?: () => void
}

export const BadBeatShowdownHands: FunctionComponent<BadBeatShowdownHandsProps> = observer((props) => {
  const store = useStores()
  const rotateCircle = useSharedValue(0)
  const textOpacity = useSharedValue(0)
  const numberOfShowdownsOpacity = useSharedValue(0)
  const { totalShowdownHands, badBeatCommonModalVisibility } = store.BadBeatCounterStore

  const { handleContinueAnimation } = props

  const rotateStyle = useAnimatedStyle(() => {
    const rotate = interpolate(rotateCircle.value, [0, 1], [-150, 0])
    const opacity = interpolate(rotateCircle.value, [0, 1], [0, 1])
    return {
      transform: [{ rotate: `${rotate}deg` }],
      opacity,
    }
  }, [])

  const zoomInStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: rotateCircle.value }],
    }
  })

  const textStyle = useAnimatedStyle(() => {
    return {
      opacity: textOpacity.value,
    }
  })

  const numberOfShowdownTextStyle = useAnimatedStyle(() => {
    return {
      opacity: numberOfShowdownsOpacity.value,
    }
  })

  useEffect(() => {
    (async () => {
      if (!badBeatCommonModalVisibility.visible) {
        await animateTiming(textOpacity, 1, { duration: 700, easing: Easing.linear })
        animateTiming(numberOfShowdownsOpacity, 1, { duration: 900, easing: Easing.linear })
        animateTiming(rotateCircle, 1, { duration: 700, easing: Easing.linear })
        handleContinueAnimation?.()
      }
    })()
  }, [badBeatCommonModalVisibility])

  return (
      <View style={styles.Container} testID="showdown_hands">
        <CustomImageBackground style={styles.ImgBackgroundPattern} resizeMode={'cover'} source={images['image_background_pattern']} />
        <View style={styles.ShowDownHandsContainer}>
          <Animated.View style={zoomInStyle}>
            <ReanimatedCustomImage style={[styles.TotalHands, rotateStyle]} source={images['image_total_hands_circle']} />
            <Animated.View style={[styles.ShowdownTextContainer, numberOfShowdownTextStyle]}>
              <CustomText style={totalShowdownHands > TEXT_SIZE_THRESHOLD ? [styles.NumOfShowdowns, styles.ShowDownHandsSmallFontSize] : [styles.NumOfShowdowns, styles.ShowDownHandsFontSize]}>{convertNumberToCommasKLC(totalShowdownHands, false, false, false, true)}</CustomText>
            </Animated.View>
          </Animated.View>
          <Animated.View style={[styles.Flex, textStyle]}>
            <CustomText style={styles.ShowdownHandText}>{translate('badBeatCounter.showdownCounter')}</CustomText>
            <CustomText style={styles.Description}>{translate('badBeatCounter.showdownHandsDescription')}</CustomText>
          </Animated.View>
        </View>
      </View>
  )
})
