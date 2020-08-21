import React, { FunctionComponent as Component, memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './table-modal-common.styles'
import Modal from 'react-native-modal'
import { colors } from '@theme'
import { ModalCommonProps } from './table-modal-common.props'

export const TableModalCommon: Component<ModalCommonProps> = memo(props => {
  const { showCommonPopup } = props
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
      style={styles.Modal}
    >
      <View style={styles.Container}>
        <Text style={styles.HeaderText}>PopupHeader</Text>
        <Text style={styles.ContentText}>{showCommonPopup.text}</Text>
        <View style={styles.ContentContainer}>
          {showCommonPopup.buttons.map((item, index) => (
            <TouchableOpacity key={index} style={styles.OkButtonContainer} onPress={item.handler}>
              <Text style={styles.ButtonText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Modal>
  )
})
