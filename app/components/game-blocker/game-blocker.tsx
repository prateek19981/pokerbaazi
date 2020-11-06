import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { ActivityIndicator, Image, TextInput, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { SwipeModal } from '../swipe-modal/swipe-modal'
import { styles } from './game-blocker.styles'
import { GameBlockerProps } from './game-blocker.props'
import { useStores } from '@models'
import { colors, Icon } from '@theme'

const logoIcon = require('./assets/pokerbaazi-logo.png')

// FIXME: Add "Could not connect!" message + retry button to blocker screen
// FIXME: Do not show blocker upon minimize
// FIXME: Blocker should be semitransparent while minimizing and disconnecting

export const GameBlocker = memo(forwardRef((props: GameBlockerProps, ref) => {

  const { message = 'Please wait...', onPress, onLoaderShow } = props
  const store = useStores()
  const swipeModalRef = useRef(null)
  const blockTitleRef = useRef(null)

  const show = useRef((duration, message) => {
    blockTitleRef.current.setNativeProps({ text: message })
    swipeModalRef.current.setAnimationDuration(duration)
    swipeModalRef.current.show()
  }).current

  const hide = useRef((duration) => {
    swipeModalRef.current.setAnimationDuration(duration)
    swipeModalRef.current.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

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
      visibleInitially={true}
    >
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
      </View>
    </SwipeModal>
  )
}))
