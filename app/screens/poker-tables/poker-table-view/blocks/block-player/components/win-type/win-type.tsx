import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'

import { CustomImage, CustomTextInput } from '@components'
import { animateTiming, Device, images } from '@utils'
import { styles } from './win-type.styles'
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { PLAYER_HEIGHT } from '../../block-player.styles'
import { DURATION_BLOCKS } from '../../../../poker-table-view.config'

export interface WinTypeRef {
  handStrength: (animate: boolean, types: string[]) => Promise<void>
}

export interface WinTypeProps {
  ref: Ref<WinTypeRef>
  blocksNotInitialized: Animated.SharedValue<boolean>
}

const winTypeBackground = images.image_winner_background

export const WinType = forwardRef((props: WinTypeProps, ref: Ref<WinTypeRef>) => {

  const { blocksNotInitialized } = props

  const typesProgress = useSharedValue(0, true)
  const typesRef = useRef(null)

  const typesStyle = useAnimatedStyle(() => {
    const opacity = interpolate(typesProgress.value, [0, 1], [0, 1])
    const scale = interpolate(typesProgress.value, [0, 1], [0, 1])
    const translateY = interpolate(typesProgress.value, [0, 1], [0, PLAYER_HEIGHT * 0.25])

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity,
      transform: [{ scale }, { translateY }],
    } : {
      opacity,
      translateY,
      scaleX: scale,
      scaleY: scale,
    }
  }, [])

  useImperativeHandle(ref, () => ({
    handStrength: async (animate, types: []) => {
      const value = types.filter((type: string) => type && type.length)
      typesRef?.current?.setNativeProps({ text: value.join('\n'), })

      if (value.length) {
        await animateTiming(typesProgress, 1, animate && { duration: 250, easing: Easing.linear })
      } else {
        await animateTiming(typesProgress, 0, animate && { duration: DURATION_BLOCKS.RESET, easing: Easing.linear })
      }
    },
  }))

  console.log('--------------------->Re-Render WIN_TYPE')

  return (
    <Animated.View style={[styles.TypesContainer, typesStyle]}>
      <CustomImage style={styles.TypesBackground} resizeMode={'stretch'} source={winTypeBackground} />
      <CustomTextInput style={styles.Types} ref={typesRef} editable={false} multiline={true} numberOfLines={2} underlineColorAndroid={null}/>
    </Animated.View>
  )
})
