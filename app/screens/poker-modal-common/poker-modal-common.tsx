import React, { FunctionComponent as Component, memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-common.styles'
import { ModalCommonProps } from './poker-modal-common.props'
import { SwipeModal } from '@components'

export const PokerModalCommon: Component<ModalCommonProps> = memo(props => {
  const { visible, showCommonPopup, onCloseModal } = props
  return (
    <SwipeModal isVisible={visible} onBackdropPress={onCloseModal} onModalHide={onCloseModal} showHeader={false}>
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
    </SwipeModal>
  )
})
