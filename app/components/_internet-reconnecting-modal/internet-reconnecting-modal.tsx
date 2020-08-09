import * as React from 'react'
import { ActivityIndicator, Image, Text, View } from 'react-native'

import { lobbyReconnectingLoaderStyles as styles } from './internet-reconnecting-modal.styles'
import { colors } from '../../../app/theme'

export interface LobbyReconnectingLoaderProps {
  visible?: boolean
}

const logoIcon = require('./assets/pokerbaazi-logo.png')

export const LobbyReconnectingLoader: React.FunctionComponent<LobbyReconnectingLoaderProps> = props => {
  const { visible } = props

  return (
    <View style={styles.ParentView}>
      <View style={styles.RowContainer}>
        <Image style={styles.PokerBaaziImage} source={logoIcon}/>
        <Text style={styles.LogoText}>PokerBaazi.com</Text>
        <Text style={styles.LogoSuperscriptText}>TM</Text>
      </View>
      <ActivityIndicator hidesWhenStopped={visible} color={colors.palette.white} size={46}/>
      <Text style={styles.LoadingText}>Reconnecting...</Text>
    </View>
  )
}
