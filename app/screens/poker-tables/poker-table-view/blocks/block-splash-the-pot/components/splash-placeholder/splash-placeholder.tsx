import { getImage } from '@assets'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import React, { ForwardedRef, forwardRef, memo, useEffect, useImperativeHandle, useState } from 'react'
import { styles } from './splash-placeholder.styles'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

export enum VISIBLE_ELEMENT {
  NONE,
  SPLASH,
  SPLASHED
}

export interface ISplashPlaceholderRef {
  setIsVisible: (value: VISIBLE_ELEMENT) => void
}

interface ISplashPlaceholderProps {
  handleSplashStatsOpen: () => void
}

const SplashPlaceholderComponent = forwardRef((props: ISplashPlaceholderProps, ref: ForwardedRef<ISplashPlaceholderRef>) => {

  const { handleSplashStatsOpen } = props
  const store = useStores()

  const [isVisible, setIsVisible] = useState<VISIBLE_ELEMENT>(VISIBLE_ELEMENT.SPLASH)
  const scale = useSharedValue<number>(1)
  const { isSplashV2Enabled } = store.AppStaticConfigStore?.splashThePotV2Config || {}

  const splashImage = isSplashV2Enabled ? 'splash_v2_icon' : 'splash_icon'
  const splashedImage = isSplashV2Enabled ? 'splashed_v2_icon' : 'splashed_icon'

  useEffect(() => {
    if (isVisible) {
      const splashed = isVisible === VISIBLE_ELEMENT.SPLASHED
      scale.value = withTiming(splashed ? 0 : 1)
    }
  }, [isVisible])

  const placeholderAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value }
    ]
  }))

  const splashedAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: 1 - scale.value }
    ]
  }))

  useImperativeHandle(ref, () => ({ setIsVisible }))

  if (isVisible === VISIBLE_ELEMENT.SPLASH) {
    return (
      <Animated.View style={[styles.SplashPotIconContainer, placeholderAnimatedStyle]}>
        <CustomTouchableOpacity onPress={handleSplashStatsOpen}>
          <CustomImage contentFit='cover' source={getImage(splashImage)} style={styles.SplashPotIcon} />
        </CustomTouchableOpacity>
      </Animated.View>
    )
  } else if (isVisible === VISIBLE_ELEMENT.SPLASHED) {
    return (
      <Animated.View style={[styles.SplashedPotIconContainer, splashedAnimatedStyle]}>
        <CustomTouchableOpacity onPress={handleSplashStatsOpen}>
          <CustomImage contentFit='cover' source={getImage(splashedImage)} style={styles.SplashPotIcon} />
        </CustomTouchableOpacity>
      </Animated.View>
    )
  } else {
    return null
  }
})

export const SplashPlaceholder = memo(SplashPlaceholderComponent)
