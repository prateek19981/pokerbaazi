import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { ActivityIndicator, Image, Text, View } from 'react-native'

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
  // const _visible = type === 'app' ? !store.isAppReady : store.isAppReady && !store.PokerTables.areAllTablesReady
  // const _animationDuration = (type === 'app' && store.PokerTables.activeTable && !store.PokerTables.activeTable.shouldQueueEvents) ? 0
  //   : (type === 'table' && store.PokerTables.openTablesCount === 1 && !store.PokerTables.areAllTablesReady) ? 0 : animationDuration

  useImperativeHandle(ref, () => ({
    show: swipeModalRef.current.show,
    hide: swipeModalRef.current.hide,
    setAnimationDuration: swipeModalRef.current.setAnimationDurationRef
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
        <Text style={styles.LoadingText}>{message}</Text>
      </View>
    </SwipeModal>
  )
})

export const LobbyReconnectingLoader = memo(LobbyReconnecting)
