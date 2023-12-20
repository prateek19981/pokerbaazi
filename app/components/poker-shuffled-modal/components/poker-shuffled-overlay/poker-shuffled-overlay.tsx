import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { ActiveTableBadge, CustomImage, CustomTouchableOpacity, Icon } from '@components'
import { images, ExpoAudioPlayer, debounce } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-shuffled-overlay.styles'
import Animated, { useAnimatedStyle, useSharedValue, withTiming, Easing, withDelay, interpolate } from 'react-native-reanimated'
import { HEIGHT } from '../../styles'
const audioURL = require('./assets/shuffled.mp3')

export const PokerShuffledOverlay = observer(forwardRef(({ onPressShare, onClosePress, showShareButton = true, showGeneric = true } : any, ref) => {

  const store = useStores()
  const { isAudioPlaying } = store.PokerShuffledStore

  const rightButtons = useRef(null)
  const shareButton = useRef(null)
  const audioManager = useRef(null)
  const activeBadgeRef = useRef(null)
  const shareButtonValue = useSharedValue(0)
  const shareButtonStyle = useAnimatedStyle(() => {
    return {
      opacity: shareButtonValue.value,
      height: interpolate(shareButtonValue.value, [0, 1], [0, 47 * HEIGHT / 812])
    }
  })

  const animateShareButton = () => {
    shareButtonValue.value = withDelay(5000, withTiming(1, { duration: 200, easing: Easing.linear }))
  }

  const resetShareButtonAnimation = () => {
    shareButtonValue.value = 0
  }

  const hideButtons = () => {
    rightButtons.current?.setNativeProps({ display: 'none' })
    shareButton.current?.setNativeProps({ display: 'none' })
    activeBadgeRef.current?.setNativeProps({ display: 'none' })
  }
  const showButtons = () => {
    rightButtons.current?.setNativeProps({ display: 'flex' })
    shareButton.current?.setNativeProps({ display: 'flex' })
    activeBadgeRef.current?.setNativeProps({ display: 'flex' })
  }

  const playAudio = async () => {
    if (!audioManager.current) {
      audioManager.current = await ExpoAudioPlayer.createAsync(audioURL, true)
    }
    await audioManager.current?.playAsync()
    store.PokerShuffledStore.setAudioPlaying(true)
  }

  const pauseAudio = () => {
    audioManager?.current?.pauseAsync()
    store.PokerShuffledStore.setAudioPlaying(false)
  }

  const stopAudio = async () => {
    await audioManager?.current.unloadAsync()
    audioManager.current = null
  }

  const onToggleAudioPress = () => {
    store.PokerShuffledStore.setAudioPlaying(!isAudioPlaying)
  }

  useEffect(() => {
    if (isAudioPlaying && !store.isAppMinimized) {
      playAudio()
    } else {
      pauseAudio()
    }
  }, [isAudioPlaying, store.isAppMinimized])

  useEffect(() => {
    return () => {
      stopAudio()
    }
  }, [])

  useImperativeHandle(ref, () => ({ showButtons, hideButtons, animateShareButton, resetShareButtonAnimation, playAudio, pauseAudio }))
  const hitSlop = { bottom: 5, top: 5, left: 5, right: 5 }
  return (
    <View style={styles.Container} pointerEvents={'box-none'}>
      <View style={styles.HeaderContainer}>
        <View style={styles.Logo} />
        <View ref={rightButtons} style={styles.HeaderRightContainer}>
          <CustomTouchableOpacity hitSlop={hitSlop} style={styles.HeaderButton} onPress={onToggleAudioPress}>
            <Icon name={'audio'} color={colors.palette.white} size={20} />
            { !isAudioPlaying && <View style={styles.Slash}/> }
          </CustomTouchableOpacity>
          <CustomTouchableOpacity hitSlop={hitSlop} style={styles.HeaderButton} onPress={onClosePress}>
            <Icon name={'header-cross'} color={colors.palette.white} size={20} />
          </CustomTouchableOpacity>
        </View>
      </View>

      {showShareButton ? (
        <Animated.View style={shareButtonStyle}>
          <CustomTouchableOpacity ref={shareButton} style={styles.ShareButton} onPress={debounce(onPressShare, 500)}>
            <CustomImage style={styles.Share} source={images.share_button_public} />
          </CustomTouchableOpacity>
        </Animated.View>
      ) : null}
      <View ref={activeBadgeRef} style={styles.ActiveBadge} pointerEvents='box-none' >
        <ActiveTableBadge onShuffleModal={true} />
      </View>
    </View>
  )

}))
