import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { Text, View } from 'react-native'

import { CustomImage, CustomTouchableOpacity } from '@components'

import { styles } from './start-playing-button.style'
import { observer } from 'mobx-react-lite'
import { images } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { translate } from '@translate'
import { FREEROLL_PRACTICE_TABS } from '@constants'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, Easing, withRepeat, withTiming } from 'react-native-reanimated'
import { animateTiming } from '../../../../screens/poker-tables/poker-table-view-new/blocks'

interface StartPlayingButtonProps {
  hide: () => void
}

export const StartPlayingButton = observer(
  forwardRef((props: StartPlayingButtonProps, ref) => {
    const { hide } = props
    const navigation = useNavigation()
    const highlights = useSharedValue(0)

    const startPlaying = useRef(() => {
      hide()
      navigation.navigate('HomePracticeGames', { tab: FREEROLL_PRACTICE_TABS.practice.name })
    }).current

    const highlightStyle = useAnimatedStyle(() => {
      return {
        transform: [
          {
            translateX: interpolate(highlights.value, [0, 1], [0, 310]),
          },
        ],
      }
    })

    const animateButton = () => {
      highlights.value = withRepeat(withTiming(1, { duration: 5500 }), 20, false)
    }

    const resetAnimation = () => {
      animateTiming(highlights, 1, { duration: 0, easing: Easing.linear })
    }

    useImperativeHandle(ref, () => ({ animateButton, resetAnimation }))

    return (
      <CustomTouchableOpacity style={styles.ButtonContainer} onPress={startPlaying}>
        <CustomImage source={images['image_chips_left']} style={styles.ChipsLeftImage} resizeMode={'contain'} />
        <CustomImage source={images['image_chips_right']} style={styles.ChipsRightImage} resizeMode={'contain'} />
        <CustomImage source={images['image_single_chip_left']} style={styles.SingleChipLeftImage} resizeMode={'contain'} />
        <CustomImage source={images['image_single_chip_right']} style={styles.SingleChipRightImage} resizeMode={'contain'} />

        <View style={styles.Overflow}>
          <View style={styles.StartPlayingButton}>
            <Animated.View style={[styles.BlocksContainer, highlightStyle]}>
              <View style={styles.Block1}></View>
              <View style={styles.Block2}></View>
            </Animated.View>
            <Text style={styles.ButtonText}>{translate('tutorial.startPlaying').toUpperCase()}</Text>
          </View>
        </View>
        <Text style={styles.ChipsCreditedText}>{translate('tutorial.5LacChipsCredited')}</Text>
      </CustomTouchableOpacity>
    )
  }),
)
