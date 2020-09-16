import * as React from 'react'
import { memo, useEffect } from 'react'
import { ActivityIndicator, Image, Text, View } from 'react-native'

import { styles } from './internet-reconnect.styles'
import { colors, Icon } from '@theme'
import { LobbyReconnectingLoaderProps } from './internet-reconnect.props'
import { SwipeModal } from '../swipe-modal/swipe-modal'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const logoIcon = require('./assets/pokerbaazi-logo.png')

export const LobbyReconnectingLoader: React.FunctionComponent<LobbyReconnectingLoaderProps> = observer((props) => {
  const { type = 'app', message = 'Please wait...', animationDuration = 200, onPress } = props
  const store = useStores()
  const _visible = type === 'app' ? !store.isAppReady : store.isAppReady && !store.PokerTableMain.areAllTablesReady
  const _animationDuration = (type === 'app' && store.PokerTableMain.activeTable && !store.PokerTableMain.activeTable.shouldQueueEvents) ? 0
    : (type === 'table' && store.PokerTableMain.openTablesCount === 1 && !store.PokerTableMain.areAllTablesReady) ? 0 : animationDuration

  // console.log("LobbyReconnectingLoader", type, store.isAppReady, store.PokerTableMain.areAllTablesReady)

  return (
    <SwipeModal
      isVisible={_visible}
      onBackdropPress={onPress}
      onModalHide={onPress}
      animationDuration={_animationDuration}
      showHeader={false}
      enableSwipe={false}
      inOutAnimation={'fade'}
      containerStyle={styles.Modal}
    >
      <View style={styles.Container}>
        <View style={styles.RowContainer}>
          <Image style={styles.PokerBaaziImage} source={logoIcon} />
          <Icon name={'pokerbaazi-text'} color={colors.palette.white} size={25} />
        </View>
        <ActivityIndicator color={colors.palette.white} size={'large'} />
        <Text style={styles.LoadingText}>{message}</Text>
      </View>
    </SwipeModal>
  )
})
