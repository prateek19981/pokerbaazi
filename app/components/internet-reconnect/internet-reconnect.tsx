import * as React from 'react'
import { ActivityIndicator, Image, Text, TouchableWithoutFeedback, View } from 'react-native'

import { styles } from './internet-reconnect.styles'
import { colors, Icon } from '@theme'
import { LobbyReconnectingLoaderProps } from './internet-reconnect.props'
import { memo } from 'react'

const logoIcon = require('./assets/pokerbaazi-logo.png')

export const LobbyReconnectingLoader: React.FunctionComponent<LobbyReconnectingLoaderProps> = memo(props => {
  const { visible, message = 'Reconnecting...' } = props

  return visible ? (
    <TouchableWithoutFeedback style={styles.Container}>
      <View style={styles.Container}>
        <View style={styles.RowContainer}>
          <Image style={styles.PokerBaaziImage} source={logoIcon} />
          <Icon name={'pokerbaazi-text'} color={colors.palette.white} size={25} />
        </View>
        <ActivityIndicator color={colors.palette.white} size={'large'} />
        <Text style={styles.LoadingText}>{message}</Text>
      </View>
    </TouchableWithoutFeedback>
  ) : null
})
