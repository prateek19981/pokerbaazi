import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useCallback, useRef } from 'react'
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
import { useAnimatedValue } from '@utils'

const logoIcon = require('./assets/pokerbaazi-logo.png')

export const FADE_DURATION = 200 // Should be same as blocks show/hide duration

export const ScreenBlocker = memo(forwardRef((props: ScreenBlockerProps, ref) => {

  const { defaultVisible = true, message } = props

  const blockerContainerRef = useRef(null)
  const blockerMessageRef = useRef(null)
  const blockerFadeOpacity = useRef(new Animated.Value(defaultVisible ? 1 : 0)).current

  const show = useRef((duration = FADE_DURATION, message = 'Initializing...') => {

    return new Promise((resolve, reject) => {

      blockerContainerRef.current.setNativeProps({ pointerEvents: 'auto' /* , style: { backgroundColor: meta.bgColor } */ })
      blockerMessageRef.current.setNativeProps({ text: message })

      if (duration > 0) {
        Animated.timing(blockerFadeOpacity, {
          toValue: 1,
          duration: duration,
          useNativeDriver: true,
        }).start(() => {
          resolve()
        })
      } else {
        blockerFadeOpacity.setValue(1)
        resolve()
      }

    })

  }).current

  const hide = useRef((duration = FADE_DURATION) => {

    console.log(Date.now(), 'Hiding blocker with duration = ', 2 * duration)

    return new Promise((resolve, reject) => {

      InteractionManager.runAfterInteractions(() => {
        Animated.timing(blockerFadeOpacity, {
          toValue: 0,
          duration: 2 * duration,
          useNativeDriver: true,
        }).start(() => {
          blockerContainerRef.current.setNativeProps({ pointerEvents: 'none' })
          resolve()
          console.log(Date.now(), 'Finished hiding blocker')
        })
      })

    })

  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <Animated.View style={[styles.Container, { opacity: blockerFadeOpacity }]} ref={blockerContainerRef}>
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
