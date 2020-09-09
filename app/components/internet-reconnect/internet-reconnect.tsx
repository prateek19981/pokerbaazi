import * as React from 'react'
import { memo } from 'react'
import { ActivityIndicator, Image, Text, View } from 'react-native'

import { styles } from './internet-reconnect.styles'
import { colors, Icon } from '@theme'
import { LobbyReconnectingLoaderProps } from './internet-reconnect.props'
import { SwipeModal } from '../swipe-modal/swipe-modal'

const logoIcon = require('./assets/pokerbaazi-logo.png')

export const LobbyReconnectingLoader: React.FunctionComponent<LobbyReconnectingLoaderProps> = memo(props => {
  const { visible, message = 'Please wait...', animationDuration = 200, onPress } = props

  return (
    <SwipeModal
      isVisible={visible}
      onBackdropPress={onPress}
      onModalHide={onPress}
      animationDuration={animationDuration}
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
