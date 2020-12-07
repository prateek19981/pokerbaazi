import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-common.styles'
import { SwipeModal } from '@components'

interface PokerModalCommonComponentProps{
  modalData: any
  onCloseModal?: () => void
}
export const PokerModalCommonComponent = memo(forwardRef((props: PokerModalCommonComponentProps, ref) => {
  const { modalData, onCloseModal } = props
  const { header, description, buttons } = modalData || { }

  const commmonModalRef = useRef(null)

  useImperativeHandle(ref, () => ({
    show: commmonModalRef.current.show,
    hide: commmonModalRef.current.hide
  }))

  return (
    <SwipeModal
      ref={commmonModalRef}
      tag={'PokerModalCommon'}
      onBackdropPress={onCloseModal}
      onModalHide={onCloseModal}
      showHeader={false}
      inOutAnimation={'fade'}
      animationDuration={75}
    >
      <View style={styles.Container}>
        <Text style={styles.HeaderText}>{header}</Text>
        <Text style={styles.ContentText}>{description}</Text>
        <View style={styles.ContentContainer}>
          {buttons && buttons.map((item, index) => (
            <TouchableOpacity key={index} activeOpacity={0.6} style={styles.buttonContainer} onPress={item.handler}>
              <Text style={styles.ButtonText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SwipeModal>
  )
}))
