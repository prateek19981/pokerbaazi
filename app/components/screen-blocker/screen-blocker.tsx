import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useCallback, useRef, useEffect } from 'react'
import {
  Animated,
  ActivityIndicator,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  InteractionManager,
} from 'react-native'

import { observer } from 'mobx-react-lite'
import { styles } from './screen-blocker.styles'
import { ScreenBlockerProps } from './screen-blocker.props'
import { useStores } from '@models'
import { colors, Icon } from '@theme'

const logoIcon = require('./assets/pokerbaazi-logo.png')

export const FADE_DURATION = 200 // Should be same as blocks show/hide duration

export const ScreenBlocker = memo(forwardRef((props: ScreenBlockerProps, ref) => {

  const { defaultVisible = true, onOpen, onClose, message } = props

  const blockerContainerRef = useRef(null)
  const blockerMessageRef = useRef(null)
  const blockerFadeOpacity = useRef(new Animated.Value(defaultVisible ? 1 : 0)).current
  const visibilityState = useRef(defaultVisible)

  // useEffect(() => {
  //   blockerContainerRef.current.setNativeProps({ pointerEvents: 'none' })
  // }, [])

  const show = useRef((duration = FADE_DURATION, message = 'Initializing...') => {

    return new Promise((resolve, reject) => {
      !!onOpen && onOpen()
      blockerMessageRef.current.setNativeProps({ text: message })

      if (visibilityState.current)
        resolve()
      else if (duration > 0) {
        visibilityState.current = true
        blockerContainerRef.current.setNativeProps({ pointerEvents: 'auto' })
        Animated.timing(blockerFadeOpacity, {
          toValue: 1,
          duration: duration,
          useNativeDriver: true,
        }).start(() => {
          resolve()
        })
      } else {
        visibilityState.current = true
        blockerContainerRef.current.setNativeProps({ pointerEvents: 'auto' })
        blockerFadeOpacity.setValue(1)
        resolve()
      }

    })

  }).current

  const hide = useRef((duration = FADE_DURATION) => {

    return new Promise((resolve, reject) => {
      !!onClose && onClose()
      if (!visibilityState.current)
        resolve()
      else if (duration > 0) {
        Animated.timing(blockerFadeOpacity, {
          toValue: 0,
          duration: duration,
          useNativeDriver: true,
        }).start(() => {
          visibilityState.current = false
          blockerContainerRef.current.setNativeProps({ pointerEvents: 'none' })
          resolve()
        })
      } else {
        blockerFadeOpacity.setValue(0)
        visibilityState.current = false
        blockerContainerRef.current.setNativeProps({ pointerEvents: 'none' })
        resolve()
      }

    })

  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <Animated.View
      ref={blockerContainerRef}
      pointerEvents={ defaultVisible ? 'auto' : 'none' }
      style={[styles.Container, { opacity: blockerFadeOpacity }]}
    >
      <View style={styles.RowContainer}>
        <Image style={styles.PokerBaaziImage} source={logoIcon}/>
        <Icon name={'pokerbaazi-text'} color={colors.palette.white} size={25}/>
      </View>
      <ActivityIndicator
        color={colors.palette.white}
        size={'large'}
      />
      <TextInput
        style={styles.MessageText}
        ref={blockerMessageRef}
        defaultValue={'Initializing...'}
        editable={false}
        underlineColorAndroid={null}
      />
    </Animated.View>
  )
}))
