import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { Animated, ActivityIndicator, TextInput, View, TouchableOpacity, Text } from 'react-native'

import { colors, Icon } from '@theme'
import { images } from '@utils'

import { CustomImage } from '../custom-image'

import { BlockerType, ScreenBlockerProps } from './screen-blocker.props'
import { styles } from './screen-blocker.styles'

const blockerImages = {
  cash: images['image_blocker_game_type_cash'],
  tourney: images['image_blocker_game_type_tourney'],
  sng: images['image_blocker_game_type_sng'],

}
export const FADE_DURATION = 200 // Should be same as blocks show/hide duration

export const ScreenBlocker = memo(forwardRef((props: ScreenBlockerProps, ref) => {

  const {
    defaultVisible = true,
    backgroundColor = colors.palette.black35,
    timeout,
    buttonText = 'Close',
    type,
    onOpen,
    onClose,
    onTimeout,
    onButtonPress
  } = props

  const blockerContainerRef = useRef<View>(null)
  // const gameTypeImageRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const blockerMessageRef = useRef<TextInput>(null)
  const buttonRef = useRef<TouchableOpacity>(null)

  const visibilityState = useRef<boolean>(defaultVisible)
  const timeoutRef = useRef<any>(null)

  const opacity = useRef<Animated.Value>(new Animated.Value(defaultVisible ? 1 : 0)).current

  const showButton = useRef(() => {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    buttonRef.current && buttonRef.current.setNativeProps({ display: 'flex' })
  }).current

  const hideButton = useRef(() => {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    buttonRef.current && buttonRef.current.setNativeProps({ display: 'none' })
  }).current

  const show = useRef((duration = FADE_DURATION, message = 'Initializing...', type?: BlockerType) => {

    return new Promise((resolve) => {
      !!onOpen && onOpen()
      blockerMessageRef.current.setNativeProps({ text: message })
      blockerContainerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      loaderRef.current.setNativeProps({ animating: true })

      // if (type) {
      //   gameTypeImageRef.current.setNativeProps({ source: blockerImages[type], display: 'flex' })
      // }

      if (!timeoutRef.current && timeout && onTimeout) {
        timeoutRef.current = setTimeout(onTimeout, timeout)
      }

      if (visibilityState.current) {

        resolve()

      } else if (duration > 0) {

        visibilityState.current = true
        Animated.timing(opacity, {
          toValue: 1,
          duration: duration,
          useNativeDriver: true,
        }).start(() => {
          resolve()
        })

      } else {

        visibilityState.current = true
        opacity.setValue(1)
        resolve()

      }

    })

  }).current

  const hide = useRef((duration = FADE_DURATION) => {

    return new Promise((resolve) => {
      !!onClose && onClose()
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
      if (!visibilityState.current) {
        loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
        resolve()
      } else if (duration > 0) {

        Animated.timing(opacity, {
          toValue: 0,
          duration: duration,
          useNativeDriver: true,
        }).start(() => {

          visibilityState.current = false
          blockerContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
          loaderRef.current.setNativeProps({ animating: false })
          // gameTypeImageRef.current.setNativeProps({ source: null, display: 'none' })
          hideButton()
          resolve()

        })

      } else {

        opacity.setValue(0)
        visibilityState.current = false
        blockerContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
        loaderRef.current.setNativeProps({ animating: false })
        hideButton()
        resolve()

      }

    })

  }).current

  const setType = useRef((type: BlockerType) => {
    // gameTypeImageRef.current.setNativeProps({ source: blockerImages[type], display: 'flex' })
  })

  useEffect(() => {
    return () => {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide, showButton, hideButton, setType }))

  return (
    <Animated.View ref={blockerContainerRef} style={[styles.Container, { backgroundColor, opacity: 1 }]}>

      <View style={styles.RowContainer}>
        <CustomImage style={styles.PokerBaaziImage} source={images['image_pokerbaazi_logo']}/>
        <Icon name={'pokerbaazi-text'} color={colors.palette.white} size={25}/>
      </View>

      {/* <CustomImage style={styles.GameTypeImage} ref={gameTypeImageRef} source={blockerImages[type]} /> */}

      <ActivityIndicator ref={loaderRef} color={colors.palette.white} size={'large'} animating={true} />

      <TextInput
        style={styles.MessageText}
        ref={blockerMessageRef}
        defaultValue={'Initializing...'}
        editable={false}
        underlineColorAndroid={null}
      />
      <View style={styles.ButtonContainer}>
        <TouchableOpacity ref={buttonRef} style={styles.Button} onPress={onButtonPress}>
          <Text style={styles.ButtonText}>{buttonText}</Text>
        </TouchableOpacity>
      </View>

    </Animated.View>
  )
}))
