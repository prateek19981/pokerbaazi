import * as React from 'react'
import { ActivityIndicator, Image, Text, TouchableWithoutFeedback, View } from 'react-native'

import { styles } from './internet-reconnect.styles'
import { colors } from '@theme'
import { LobbyReconnectingLoaderProps } from './internet-reconnect.props'

const logoIcon = require('./assets/pokerbaazi-logo.png')

export const LobbyReconnectingLoader: React.FunctionComponent<LobbyReconnectingLoaderProps> = props => {
  const { visible, message = 'Reconnecting...', onPress } = props

  return visible ? (
    <TouchableWithoutFeedback style={styles.Container} onPress={onPress}>
      <View style={styles.Container}>
        <View style={styles.RowContainer}>
          <Image style={styles.PokerBaaziImage} source={logoIcon} />
          <Text style={styles.LogoText}>PokerBaazi.com</Text>
          <Text style={styles.LogoSuperscriptText}>TM</Text>
        </View>
        <ActivityIndicator color={colors.palette.white} size={'large'} />
        <Text style={styles.LoadingText}>{message}</Text>
      </View>
    </TouchableWithoutFeedback>
  ) : null
}
