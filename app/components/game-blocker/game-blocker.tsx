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

enum DURATION {
  BUTTON_SHOW = 150,
  BUTTON_HIDE = 150,
  BLOCKER_FADE_DURATION = 200
}

const TABLE_INIT_MESSAGE = 'Initializing game table...'

export enum GAME_BLOCKER_CONFIG {
  INITIALIZING = 'INITIALIZING',
  JOIN = 'JOIN',
  COUND_NOT_CONNECT = 'COUND_NOT_CONNECT',
  RECONNECTING = 'RECONNECTING'
}

const metadata = {
  [GAME_BLOCKER_CONFIG.INITIALIZING]: {
    show: true,
    message: TABLE_INIT_MESSAGE,
    opacity: 1
  },
  [GAME_BLOCKER_CONFIG.JOIN]: {
    show: true,
    duration: DURATION.BLOCKER_FADE_DURATION,
    message: TABLE_INIT_MESSAGE,
    opacity: 1
  },
  [GAME_BLOCKER_CONFIG.COUND_NOT_CONNECT]: {
    message: 'Could not connect!',
    button: true
  },
  [GAME_BLOCKER_CONFIG.RECONNECTING]: {
    show: true,
    message: 'Reconnecting...',
    opacity: 0.35
  }
}

export const GameBlocker = memo(forwardRef((props: GameBlockerProps, ref) => {

  const { message = TABLE_INIT_MESSAGE, onPress, onBack, onReconnect, onLoaderShow } = props
  const store = useStores()
  const swipeModalRef = useRef(null)
  const blockTitleRef = useRef(null)
  const backgroundRef = useRef(null)
  const button = useAnimatedValue(0)

  const buttonShow = () => {
    Animated.timing(button, {
      toValue: 1,
      duration: DURATION.BUTTON_SHOW,
      useNativeDriver: true,
    }).start()
  }
  const buttonHide = () => {
    Animated.timing(button, {
      toValue: 0,
      duration: DURATION.BUTTON_HIDE,
      useNativeDriver: true,
    }).start()
  }

  const show = useRef((key: string) => {
    const meta = metadata[key]
    if (!meta) {
      return null
    }
    console.log('Using message: ', meta.message)
    meta.message && blockTitleRef.current.setNativeProps({ text: meta.message })
    meta.duration && swipeModalRef.current.setAnimationDuration(meta.duration)
    meta.show && swipeModalRef.current.show()
    meta.button && buttonShow()
  }).current

  const hide = useRef((duration = DURATION.BLOCKER_FADE_DURATION) => {
    swipeModalRef.current.setAnimationDuration(duration)
    swipeModalRef.current.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const back = useCallback(() => {
    onBack && onBack()
  }, [])

  const reconnect = useCallback(() => {
    onReconnect && onReconnect()
    buttonHide()
  }, [])

  return (
    <SwipeModal
      ref={swipeModalRef}
      onBackdropPress={onPress}
      onModalShow={onLoaderShow}
      onModalHide={onPress}
      showHeader={false}
      enableSwipe={false}
      inOutAnimation={'fade'}
      visibleInitially={true}
    >
      <>
        {/* <View ref={backgroundRef} style={styles.Background} /> */}
        <View style={styles.Container}>
          <View style={styles.RowContainer}>
            <Image style={styles.PokerBaaziImage} source={logoIcon}/>
            <Icon name={'pokerbaazi-text'} color={colors.palette.white} size={25}/>
          </View>
          <ActivityIndicator color={colors.palette.white} size={'large'}/>
          <TextInput
            ref={blockTitleRef}
            defaultValue={message}
            editable={false}
            style={styles.LoadingText}
            underlineColorAndroid={null}
          />
          <Animated.View style={[styles.ButtonContainer, { opacity: button }]}>
            <TouchableOpacity style={styles.Button} onPress={back} activeOpacity={1}>
              <Text style={styles.ButtonText}>Back</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.Button} onPress={reconnect} activeOpacity={1}>
              <Text style={styles.ButtonText}>Try again</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </>
    </SwipeModal>
  )
}))
