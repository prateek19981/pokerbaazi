import * as React from 'react'
import { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { Animated, ActivityIndicator, TextInput, View, TouchableOpacity, Text } from 'react-native'
import { styles } from './screen-blocker.styles'
import { ScreenBlockerProps } from './screen-blocker.props'
import { colors, Icon } from '@theme'
import { CustomImage } from '../custom-image/custom-image'
import { images } from '@utils'

const logoIcon = images['image_pokerbaazi_logo']

export const FADE_DURATION = 200 // Should be same as blocks show/hide duration

export const ScreenBlocker = memo(forwardRef((props: ScreenBlockerProps, ref) => {

  const { defaultVisible = true, onOpen, onClose, message, timeout, onTimeout, buttonText = 'Close', onButtonPress } = props

  const blockerContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const blockerMessageRef = useRef<TextInput>(null)
  const backToLobbyRef = useRef<View>(null)
  const buttonRef = useRef<TouchableOpacity>(null)

  const visibilityState = useRef<boolean>(defaultVisible)
  const timeoutRef = useRef<any>(null)

  const blockerFadeOpacity = useRef<Animated.Value>(new Animated.Value(defaultVisible ? 1 : 0)).current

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

  const show = useRef((duration = FADE_DURATION, message = 'Initializing...') => {

    return new Promise((resolve, reject) => {
      !!onOpen && onOpen()
      blockerMessageRef.current.setNativeProps({ text: message })
      blockerContainerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      loaderRef.current.setNativeProps({ animating: true })

      if (!timeoutRef.current && timeout && onTimeout) {
        timeoutRef.current = setTimeout(onTimeout, timeout)
      }

      if (visibilityState.current) {

        resolve()

      } else if (duration > 0) {

        visibilityState.current = true
        Animated.timing(blockerFadeOpacity, {
          toValue: 1,
          duration: duration,
          useNativeDriver: true,
        }).start(() => {
          resolve()
        })

      } else {

        visibilityState.current = true
        blockerFadeOpacity.setValue(1)
        resolve()

      }

    })

  }).current

  const hide = useRef((duration = FADE_DURATION) => {

    return new Promise((resolve, reject) => {
      !!onClose && onClose()
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
      if (!visibilityState.current) {
        loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
        resolve()
      } else if (duration > 0) {

        Animated.timing(blockerFadeOpacity, {
          toValue: 0,
          duration: duration,
          useNativeDriver: true,
        }).start(() => {

          visibilityState.current = false
          blockerContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
          loaderRef.current.setNativeProps({ animating: false })
          hideButton()
          resolve()

        })

      } else {

        blockerFadeOpacity.setValue(0)
        visibilityState.current = false
        blockerContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
        loaderRef.current.setNativeProps({ animating: false })
        hideButton()
        resolve()

      }

    })

  }).current

  useEffect(() => {
    return () => {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide, showButton, hideButton }))

  return (
    <Animated.View
      ref={blockerContainerRef}
      style={[styles.Container, { opacity: blockerFadeOpacity }]}
    >

      <View style={styles.RowContainer}>
        <CustomImage style={styles.PokerBaaziImage} source={logoIcon}/>
        <Icon name={'pokerbaazi-text'} color={colors.palette.white} size={25}/>
      </View>

      <ActivityIndicator ref={loaderRef} color={colors.palette.white} size={'large'} animating={false} />

      <TextInput
        style={styles.MessageText}
        ref={blockerMessageRef}
        defaultValue={'Initializing...'}
        editable={false}
        underlineColorAndroid={null}
      />
      <View style={styles.ButtonContainer}>
        <TouchableOpacity ref={buttonRef} style={styles.Button} onPress={onButtonPress}>
          <Text style={styles.ButtonText} >{buttonText}</Text>
        </TouchableOpacity>
      </View>

    </Animated.View>
  )
}))
