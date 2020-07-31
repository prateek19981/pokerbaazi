import * as React from 'react'
import { View, Text, Image, ActivityIndicator } from 'react-native'
import Modal from 'react-native-modal'

import { lobbyReconnectingLoaderStyles as styles } from './lobby-reconnecting-loader.styles'
import { palette } from '../../../theme/palette'

export interface LobbyReconnectingLoaderProps {
  visible?: boolean
}

export const LobbyReconnectingLoader: React.FunctionComponent<LobbyReconnectingLoaderProps> = props => {
  const { visible } = props

  return (
    <Modal
      isVisible={visible}
      animationIn="fadeIn"
      animationOut="fadeOut"
      coverScreen={false}
      backdropOpacity={0.95}
      backdropColor={'#0000008B'}
      hideModalContentWhileAnimating={true}
    >
      <View style={styles.ParentView}>
        <View style={styles.RowContainer}>
          <Image style={styles.PokerBaaziImage} source={require('../assets/pokerbaazi-logo.png')} />
          <Text style={styles.LogoText}>PokerBaazi.com</Text>
          <Text style={styles.LogoSuperscriptText}>TM</Text>
        </View>
        <ActivityIndicator hidesWhenStopped={visible} color={palette.white} size={46} />
        <Text style={styles.LoadingText}>Reconnecting...</Text>
      </View>
    </Modal>
  )
}
