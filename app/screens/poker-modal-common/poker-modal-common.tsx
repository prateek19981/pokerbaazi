import React, { FunctionComponent as Component, memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-common.styles'
import { ModalCommonProps } from './poker-modal-common.props'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

export const PokerModalCommon: Component<ModalCommonProps> = observer(props => {
  const { showCommonPopup, onCloseModal } = props
  const { header, description, buttons } = showCommonPopup.current

  const store = useStores()
  const isVisible = store.PokerModals.showCommonModal.isVisible

  return (
    <SwipeModal isVisible={isVisible} onBackdropPress={onCloseModal} onModalHide={onCloseModal} showHeader={false}>
      <View style={styles.Container}>
        <Text style={styles.HeaderText}>{header}</Text>
        <Text style={styles.ContentText}>{description}</Text>
        <View style={styles.ContentContainer}>
          {buttons.map((item, index) => (
            <TouchableOpacity key={index} activeOpacity={0.6} style={styles.buttonContainer} onPress={item.handler}>
              <Text style={styles.ButtonText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SwipeModal>
  )
})
