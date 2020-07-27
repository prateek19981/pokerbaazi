import * as React from "react"
import { View, Text, ActivityIndicator } from 'react-native'
import { lobbyLoaderStyles as styles } from "./lobby-loader.styles"
import Modal from 'react-native-modal'
import { palette } from "../../theme/palette"

export interface LobbyLoaderProps {
  visible?: boolean
}

const backdropOpacity = 0.5

export const LobbyLoader: React.FunctionComponent<LobbyLoaderProps> = props => {
  const { visible } = props

  return (
    <Modal
      isVisible={visible}
      animationIn="fadeIn"
      animationOut="fadeOut"
      coverScreen={false}
      backdropOpacity={backdropOpacity}
      backdropColor={palette.modalBackdropColor}
    >
      <View style={styles.ParentView}>
        <View style={styles.AnimatedParentView}>
          <ActivityIndicator
            style={styles.ActivityIndicator}
            hidesWhenStopped={visible}
            color={palette.blue_04}
            size="large"
          />
          <View style={styles.LoadingTextContainer}>
            <Text style={styles.LoadingText}>Loading...</Text>
          </View>
        </View>
      </View>
    </Modal>
  )
}
