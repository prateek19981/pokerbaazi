import * as React from 'react'
import { memo, useState, useRef, useEffect } from 'react'
import { ActivityIndicator, Image, Text, View, Animated, Easing } from 'react-native'

import { styles } from './internet-reconnect.styles'
import { colors, Icon } from '@theme'
import { LobbyReconnectingLoaderProps } from './internet-reconnect.props'
import { SwipeModal } from '../swipe-modal/swipe-modal'

const logoIcon = require('./assets/pokerbaazi-logo.png')

export const LobbyReconnectingLoader: React.FunctionComponent<LobbyReconnectingLoaderProps> = memo(props => {
  const { visible, message = 'Please wait...', onPress } = props

  return (
    <SwipeModal
      isVisible={visible}
      onBackdropPress={onPress}
      onModalHide={onPress}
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
