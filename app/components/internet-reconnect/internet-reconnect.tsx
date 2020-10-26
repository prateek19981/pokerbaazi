import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { ActivityIndicator, Image, TextInput, View } from 'react-native'

import { styles } from './internet-reconnect.styles'
import { colors, Icon } from '@theme'
import { LobbyReconnectingLoaderProps } from './internet-reconnect.props'
import { SwipeModal } from '../swipe-modal/swipe-modal'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const logoIcon = require('./assets/pokerbaazi-logo.png')

const LobbyReconnecting = forwardRef((props: LobbyReconnectingLoaderProps, ref) => {
  const { message = 'Please wait...', onPress, onLoaderShow } = props
  const store = useStores()
  const swipeModalRef = useRef(null)
  const messageRef = useRef(null)
  const show = useRef((duration, text = message) => {
    swipeModalRef.current.setAnimationDurationRef(duration)
    messageRef.current.setNativeProps({ text })
    swipeModalRef.current.show()
  }).current

  const hide = useRef((duration) => {
    swipeModalRef.current.setAnimationDurationRef(duration)
    swipeModalRef.current.hide()
  }).current

  useImperativeHandle(ref, () => ({
    show,
    hide
  }))

  return (
    <SwipeModal
      ref={swipeModalRef}
      onBackdropPress={onPress}
      onModalShow={onLoaderShow}
      onModalHide={onPress}
      showHeader={false}
      enableSwipe={false}
      inOutAnimation={'fade'}
      containerStyle={styles.Modal}
    >
      <View style={styles.Container}>
        <View style={styles.RowContainer}>
          <Image style={styles.PokerBaaziImage} source={logoIcon}/>
          <Icon name={'pokerbaazi-text'} color={colors.palette.white} size={25}/>
        </View>
        <ActivityIndicator color={colors.palette.white} size={'large'}/>
        <TextInput ref={messageRef} editable={false} style={styles.LoadingText}/>
      </View>
    </SwipeModal>
  )
})

export const LobbyReconnectingLoader = memo(LobbyReconnecting)
