import * as React from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { lobbyLoaderStyles as styles } from './lobby-loader.styles'
import { colors } from '../../../app/theme'

export interface LobbyLoaderProps {
  visible?: boolean
}

export const LobbyLoader: React.FunctionComponent<LobbyLoaderProps> = props => {
  const { visible } = props

  return (
    <View style={styles.ParentView}>
      <View style={styles.AnimatedParentView}>
        <ActivityIndicator
          style={styles.ActivityIndicator}
          hidesWhenStopped={visible}
          color={colors.palette.blue_04}
          size="large"
        />
        <View style={styles.LoadingTextContainer}>
          <Text style={styles.LoadingText}>Loading...</Text>
        </View>
      </View>
    </View>
  )
}
