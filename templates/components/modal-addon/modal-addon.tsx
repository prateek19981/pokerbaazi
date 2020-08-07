import React, { FunctionComponent as Component, memo } from 'react'
import { observer } from 'mobx-react-lite'
import { ViewStyle, Text, View, Image, TouchableOpacity, TextInput } from 'react-native'
// import { useNavigation } from "@react-navigation/native"
// import { useStores } from "../models"
import { styles } from './modal-addon.styles'
import Modal from 'react-native-modal'
import { colors } from '../../../app/theme'

interface ModalAddonProps {
  balance?: string
  visible: boolean
  toggleModal: () => void
}

export const ModalAddon: Component<ModalAddonProps> = memo( ({ balance = '24.52K', ...props }) => {
    // Pull in one of our MST stores
    // const { someStore, anotherStore } = useStores()
    // OR
    // const rootStore = useStores()

    // Pull in navigation via hook
    // const navigation = useNavigation()
    return (
      <Modal
        backdropColor={colors.palette.black_90}
        useNativeDriver={false}
        isVisible={props.visible}
        backdropOpacity={1}
        backdropTransitionOutTiming={0}
        swipeDirection={['down']}
        // swipeThreshold={100}
        scrollOffset={10}
        propagateSwipe={true}
        hideModalContentWhileAnimating={true}
        onSwipeComplete={() => {
          props.toggleModal()
        }}
        onBackdropPress={() => {
          props.toggleModal()
        }}
        style={styles.Modal}
      >
        <View style={styles.Wrapper}>
          <View style={styles.Header}>
            <View style={styles.Nodge} />
            <Text style={styles.Title}>Add-on</Text>
          </View>
          <View style={styles.Container}>
            <View style={styles.BalanceContainer}>
              <Text style={styles.Balance}>Balance : </Text>
              <Text style={[styles.Balance, { fontSize: 17, paddingLeft: 5 }]}>{balance}</Text>
            </View>
            <View style={styles.TopUpContainer}>
              <Text style={styles.TopUpText}>Add-on Cost:</Text>
              <Text style={[styles.TopUpText, { marginLeft: 15 }]}>2,500 (10K Chips)</Text>
            </View>

            <View style={styles.TopUpButtonContainer}>
              <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={() => {}}>
                <Text style={styles.TopUpButtonText}>Rebuy</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    )
  })
