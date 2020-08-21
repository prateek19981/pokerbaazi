import React, { FunctionComponent as Component, memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './table-modal-common.styles'
import Modal from 'react-native-modal'
import { colors } from '@theme'
import { ModalCommonProps } from './table-modal-common.props'

export const TableModalCommon: Component<ModalCommonProps> = memo(props => {
  const { showButtons = ['Okay', 'Cancel', 'Done'] } = props
  const showCommonPopup = {
    buttons: ['Okay', 'Cancel', 'Done'],
    text:
      'This is the body of the popup alert. This can stretch to 2 lines. Let’s make sure the content doesn’t go abov 3 lines maximum. Adding some extra text to accommodate 4 lines in this content.',
  }
  return (
    <Modal
      backdropColor={colors.palette.black90}
      useNativeDriver={false}
      isVisible={props.visible}
      backdropOpacity={1}
      backdropTransitionOutTiming={0}
      swipeDirection={['down']}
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
      <View style={styles.Container}>
        <Text style={styles.HeaderText}>PopupHeader</Text>
        <Text style={styles.ContentText}>{showCommonPopup.text}</Text>
        <View style={styles.ContentContainer}>
          {showCommonPopup.buttons
            .filter(button => showButtons.includes(button))
            .map((item, index) => (
              <TouchableOpacity key={index} style={styles.OkButtonContainer} onPress={() => props.toggleModal()}>
                <Text style={styles.ButtonText}>{item}</Text>
              </TouchableOpacity>
            ))}
        </View>
      </View>
    </Modal>
  )
})
