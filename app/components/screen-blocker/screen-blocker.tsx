import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { Animated, ActivityIndicator, TextInput, View, Text } from 'react-native'

import { colors, Icon } from '@theme'
import { images, randomNumberGenerator } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'

import { CustomImage } from '../custom-image'

import { ScreenBlockerProps } from './screen-blocker.props'
import { styles } from './screen-blocker.styles'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

export const FADE_DURATION = 200 // Should be same as blocks show/hide duration

export const ScreenBlocker = memo(forwardRef((props: ScreenBlockerProps, ref) => {

  const store = useStores()

  const {
    defaultVisible = true,
    backgroundColor = colors.palette.black60,
    timeout,
    buttonText = 'Close',
    onOpen,
    onClose,
    onTimeout,
    onButtonPress
  } = props

  const blockerContainerRef = useRef<View>(null)
  // const gameTypeImageRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const blockerMessageRef = useRef<TextInput>(null)
  const blockerFairPlayMessageRef = useRef<TextInput>(null)
  const buttonRef = useRef<any>(null)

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

  const show = useRef((duration = FADE_DURATION, message = 'Initializing...') => {

    return new Promise((resolve) => {
      !!onOpen && onOpen()
      blockerMessageRef.current.setNativeProps({ text: message })
      blockerContainerRef.current && blockerContainerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      loaderRef.current && loaderRef.current.setNativeProps({ animating: true })

      if (!timeoutRef.current && timeout && onTimeout) {
        timeoutRef.current = setTimeout(onTimeout, timeout)
      }
      const loaderMessages = store.AppStaticConfigStore.loaderConfig?.loaderMessages || []

      if (loaderMessages.length) {
        const randomIndex = randomNumberGenerator(0, loaderMessages.length - 1)
        blockerFairPlayMessageRef.current.setNativeProps({ text: loaderMessages[randomIndex] })
      }

      if (visibilityState.current) {

        resolve(true)

      } else if (duration > 0) {

        visibilityState.current = true
        Animated.timing(opacity, {
          toValue: 1,
          duration: duration,
          useNativeDriver: true,
        }).start(() => {
          resolve(true)
        })

      } else {

        visibilityState.current = true
        opacity.setValue(1)
        resolve(true)

      }

    })

  }).current

  const hide = useRef((duration = FADE_DURATION) => {

    return new Promise((resolve) => {
      !!onClose && onClose()
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
      if (!visibilityState.current) {
        loaderRef.current && loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
        resolve(true)
      } else if (duration > 0) {

        Animated.timing(opacity, {
          toValue: 0,
          duration: duration,
          useNativeDriver: true,
        }).start(() => {

          visibilityState.current = false
          blockerContainerRef.current && blockerContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
          loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
          hideButton()
          resolve(true)

        })

      } else {

        opacity.setValue(0)
        visibilityState.current = false
        blockerContainerRef.current && blockerContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
        loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
        hideButton()
        resolve(true)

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
    <Animated.View ref={blockerContainerRef} style={[styles.Container, { backgroundColor }]}>

      <View style={styles.RowContainer}>
        <CustomImage style={styles.PokerBaaziImage} source={images['image_pokerbaazi_logo']}/>
        <Icon name={'pokerbaazi-text'} color={colors.palette.white} size={25}/>
      </View>

      <ActivityIndicator ref={loaderRef} color={colors.palette.white} size={'large'} animating={true} />

      <TextInput
        style={styles.MessageText}
        ref={blockerMessageRef}
        defaultValue={translate('pokerTable.initialising')}
        editable={false}
        underlineColorAndroid={null}
      />

      <View style={styles.FairPlayContainer}>
        <CustomImage style={styles.BulbImage} source={images['image_bulb']}/>
        <TextInput
          style={styles.FairPlayText}
          ref={blockerFairPlayMessageRef}
          defaultValue={translate('pokerTable.fairPlayMessage')}
          editable={false}
          underlineColorAndroid={null}
          multiline={true}
        />
      </View>

      <View style={styles.BottomViewContainer}>
        <View style={styles.SecuredByContainer}>
          <CustomImage source={images.tick_circle} style={styles.TickIcon}/>
          <Text style={styles.SecuredByText}>{translate('pokerTable.securedBy')}</Text>
        </View>
        <CustomImage style={styles.FairPlayImage} source={images.baazi_fair_play} resizeMode={'contain'}/>
        <View style={styles.ButtonContainer}>
          <CustomTouchableOpacity ref={buttonRef} style={styles.Button} onPress={onButtonPress}>
            <Text style={styles.ButtonText}>{buttonText}</Text>
          </CustomTouchableOpacity>
        </View>
      </View>
    </Animated.View>
  )
}))
