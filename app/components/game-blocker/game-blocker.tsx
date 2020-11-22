import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useCallback, useRef } from 'react'
import { Animated, ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View, } from 'react-native'
import { observer } from 'mobx-react-lite'
import { SwipeModal } from '../swipe-modal/swipe-modal'
import { styles } from './game-blocker.styles'
import { GameBlockerProps } from './game-blocker.props'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { useAnimatedValue } from '@utils'

const logoIcon = require('./assets/pokerbaazi-logo.png')

export const FADE_DURATION = 200 // Should be same as blocks show/hide duration

export enum GAME_BLOCKER_CONFIG {
  INITIALIZING = 'INITIALIZING',
  JOIN_TABLE = 'JOIN_TABLE',
  CANNOT_CONNECT = 'CANNOT_CONNECT',
  RECONNECTING = 'RECONNECTING'
}

const metadata = {
  [GAME_BLOCKER_CONFIG.INITIALIZING]: {
    show: true,
    message: 'Initializing game table...',
    // bgColor: colors.palette.black35,
    duration: 0,
    showReconnect: false,
  },
  [GAME_BLOCKER_CONFIG.JOIN_TABLE]: {
    show: true,
    message: 'Joining game table...',
    // bgColor: colors.palette.black35,
    duration: FADE_DURATION,
    showReconnect: false,
  },
  [GAME_BLOCKER_CONFIG.CANNOT_CONNECT]: {
    show: false,
    message: 'Could not connect!',
    // bgColor: colors.palette.black35,
    duration: FADE_DURATION,
    showReconnect: true,
  },
  [GAME_BLOCKER_CONFIG.RECONNECTING]: {
    show: true,
    message: 'Reconnecting...',
    // bgColor: colors.palette.black35,
    duration: FADE_DURATION,
    showReconnect: true,
  }
}

export const GameBlocker = memo(forwardRef((props: GameBlockerProps, ref) => {

  const { message, onGoBack, onReconnect } = props

  const blockerContainerRef = useRef(null)
  const blockerMessageRef = useRef(null)
  const blockerFadeOpacity = useRef(new Animated.Value(1)).current
  const reconnectFormOpacity = useRef(new Animated.Value(0)).current
  const defaultMessage = metadata[GAME_BLOCKER_CONFIG.INITIALIZING].message

  const show = useRef((key: string) => {

    return new Promise((resolve, reject) => {

      const meta = metadata[key]
      if (!meta) return

      blockerContainerRef.current.setNativeProps({ pointerEvents: 'auto' /* , style: { backgroundColor: meta.bgColor } */ })
      blockerMessageRef.current.setNativeProps({ text: meta.message })

      if (meta.showReconnect) {
        Animated.timing(reconnectFormOpacity, {
          toValue: 1,
          duration: FADE_DURATION,
          useNativeDriver: true,
        }).start()
      }

      if (meta.duration > 0) {
        Animated.timing(blockerFadeOpacity, {
          toValue: 1,
          duration: meta.duration,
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

    return new Promise((resolve, reject) => {
      Animated.timing(blockerFadeOpacity, {
        toValue: 0,
        duration: duration,
        useNativeDriver: true,
      }).start(() => {
        blockerContainerRef.current.setNativeProps({ pointerEvents: 'none' })
        reconnectFormOpacity.setValue(0)
        resolve()
      })
    })

  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const goBack = useCallback(() => {
    onGoBack && onGoBack()
  }, [])

  const reconnect = useCallback(() => {
    onReconnect && onReconnect()

    Animated.timing(reconnectFormOpacity, {
      toValue: 0,
      duration: FADE_DURATION,
      useNativeDriver: true,
    }).start()

  }, [])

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
        defaultValue={defaultMessage}
        editable={false}
        underlineColorAndroid={null}
      />
      <Animated.View style={[styles.ButtonContainer, { opacity: reconnectFormOpacity }]}>
        <TouchableOpacity style={styles.Button} onPress={goBack} activeOpacity={1}>
          <Text style={styles.ButtonText}>Go back to lobby</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.Button} onPress={reconnect} activeOpacity={1}>
          <Text style={styles.ButtonText}>Retry to connect</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  )
}))
