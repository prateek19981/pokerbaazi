import React, { forwardRef, FunctionComponent as Component, memo, useImperativeHandle, useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-common.styles'
import { ModalCommonProps } from './poker-modal-common.props'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

interface PokerModalCommonComponentProps{
  showCommonPopup: any
  onCloseModal?: () => void
}
export const PokerModalCommonComponent = memo(forwardRef((props: PokerModalCommonComponentProps, ref) => {
  const { showCommonPopup, onCloseModal } = props
  const { header, description, buttons } = showCommonPopup.current || showCommonPopup

  const commmonModalRef = useRef(null)

  useImperativeHandle(ref, () => ({
    show: commmonModalRef.current.show,
    hide: commmonModalRef.current.hide
  }))

  return (
    <SwipeModal
      ref={commmonModalRef}
      onBackdropPress={onCloseModal}
      onModalHide={onCloseModal}
      showHeader={false}
      inOutAnimation={'fade'}
      animationDuration={75}
      tag={'PokerModalCommon PlayerInfo'}
    >
      {console.log('PokerModalCommon Render')}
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
