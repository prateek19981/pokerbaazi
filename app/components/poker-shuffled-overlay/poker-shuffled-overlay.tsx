import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { colors } from '@theme'
import Animated, { useAnimatedStyle, useSharedValue, withTiming, Easing, withDelay, interpolate } from 'react-native-reanimated'

import { Icon } from '@baazi-games/rn-icomoon'
import { GRADIENT_COLORS, HEIGHT, styles } from './poker-shuffled-overlay.styles'
import { CustomTouchableOpacity, CustomView } from '../custom-native-components'
import { ShareButtons } from '../poker-shuffled-overlay-share-buttons'
import { LONGEST_ANIMATION_DURATION } from '@baazi-games/pb-shuffled/src/shuffled-constants'
import { CustomLinearGradient } from '../custom-linear-gradient'
import {Audio} from 'expo-av'
import { ExpoAudioPlayer } from '@utils'
import { SVGS } from '@assets'
interface PokerShuffledOverlayProps {
  onSharePress: (isSharingForWeb: boolean) => void
  onClosePress: () => void
  onSavePress: () => Promise<void>
  onViewPress: () => void
  showShareButton?: boolean
}
export interface PokerShuffledOverlayRef {
  showButtons: () => void
  hideButtons: () => void
  animateShareButton: (isIntroFrame: boolean) => void
  resetShareButtonAnimation: () => void
  setIsLastFrame: (isLastFrame: boolean) => void
  // audio
  playAudio: () => Promise<void>
  pauseAudio: () => Promise<void>
  stopAudio:  () => Promise<void>
  userPlayingChoice: boolean
}
const hitSlop = { bottom: 5, top: 5, left: 5, right: 5 }

export const PokerShuffledOverlay = React.memo(forwardRef<PokerShuffledOverlayRef, PokerShuffledOverlayProps>((props, ref) => {
  const [isAudioPlaying, setIsAudioPlaying ] = useState(true)
  const sound = useRef<null|Audio.Sound>(null)

  const { onSharePress, onClosePress, onViewPress, onSavePress} = props
  const [isLastFrame, setIsLastFrame] = useState(false)
  const [isButtonVisible, setIsButtonVisible] = useState(true)
  const shareButtonValue = useSharedValue(0)

  // share button animation with 3 sec delay.
  const shareButtonStyle = useAnimatedStyle(
    () => ({
      opacity: shareButtonValue.value,
      height: interpolate(shareButtonValue.value, [0, 1], [0, (47 * HEIGHT) / 780])
    }),
    [shareButtonValue.value]
  )

  // imperative methods
  const animateShareButton = (isIntroFrame: boolean): void => {
    if (isIntroFrame) {
      shareButtonValue.value = 0
    } else {
      shareButtonValue.value = withDelay(LONGEST_ANIMATION_DURATION, withTiming(1, { duration: 200, easing: Easing.linear }))
    }
  }

  const resetShareButtonAnimation = (): void => {
    shareButtonValue.value = 0
  }

  // imperative methods
  const hideButtons = (): void => {
    setIsButtonVisible(false)
  }

  const showButtons = (): void => {
    setIsButtonVisible(true)
  }
  const setIsLastFrameImperative = ( val: boolean): void => {
    setIsLastFrame(val)
  }

  const playAudio = async (): Promise<void> => {
    if (sound.current) {
      await sound.current.playAsync()
      setIsAudioPlaying(true)
    }
  }

  const pauseAudio = async (): Promise<void> => {
    if (sound.current) {
      await sound.current.pauseAsync()
      setIsAudioPlaying(false)
    }
  }

  const stopAudio = async (): Promise<void> => {
    if (sound.current) {
      await sound.current.stopAsync() // Stop the audio before unloading
      await sound.current.unloadAsync() // Unload to free up resources
    }
  }

  useImperativeHandle(ref, () => ({
    userPlayingChoice: isAudioPlaying,
    showButtons,
    hideButtons,
    animateShareButton,
    resetShareButtonAnimation,
    pauseAudio,
    playAudio,
    stopAudio,
    setIsLastFrame: setIsLastFrameImperative
  }))

  const loadAudio = useCallback(async () => {
    const audioSound = await ExpoAudioPlayer.loadLocalAudio(require('./assets/shuffled.mp3'), true)
    sound.current = audioSound
    await sound.current.setIsLoopingAsync(true)
    await sound.current.playAsync()
  }, [])

  useEffect(() => {
    loadAudio()
    return (): void => { // effect unmount will clear instance of sound, only use stop here.
      if (sound.current) {
        sound.current.stopAsync() // Stop the audio before unloading
        sound.current.unloadAsync() // Unload to free up resources
      }
    }
  }, [])

  const onToggleAudioPress = async (): Promise<void> => {
    if (sound.current) {
      if (isAudioPlaying) {
        await sound.current.pauseAsync()
      } else {
        await sound.current.playAsync()
      }
      setIsAudioPlaying(!isAudioPlaying)
    }
  }

  return (
    <CustomView style={styles.Container} pointerEvents={'box-none'}>
      <CustomLinearGradient colors={GRADIENT_COLORS} style={isButtonVisible ? styles.GradientContainer : styles.GradientContainerNone}/>
      <CustomView style={styles.HeaderContainer}>
        {/* pokerbaazi logo goes here.*/}
        <CustomView style={styles.Logo} >
          <SVGS.PBLogoRound height={32} width={32}/>
        </CustomView>
        <CustomView style={isButtonVisible ? styles.HeaderRightContainer : styles.HeaderRightHiddenContainer}>
          <CustomTouchableOpacity hitSlop={hitSlop} style={styles.HeaderButton} onPress={onToggleAudioPress}>
            <Icon name={'audio'} color={colors.palette.white} size={20} />
            {!isAudioPlaying && <CustomView style={styles.Slash} />}
          </CustomTouchableOpacity>
          <CustomTouchableOpacity hitSlop={hitSlop} style={styles.HeaderButtonCross} onPress={onClosePress}>
            <Icon name={'addition-rounded'} color={colors.palette.white} size={20} />
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
      <Animated.View style={shareButtonStyle}>
        <CustomView style={isButtonVisible ? styles.ShareButton : styles.ShareButtonHidden}>
          <ShareButtons onSharePress={onSharePress} onViewPress={onViewPress} onSavePress={onSavePress} isLastFrame={isLastFrame} />
        </CustomView>
      </Animated.View>
    </CustomView>
  )
}))
