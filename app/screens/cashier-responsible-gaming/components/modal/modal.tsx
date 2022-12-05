import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity, SwipeModal } from '@components'

import IncreaseLimitIcon from '../../assets/decrease-limit-popup.svg'

import { styles } from './modal.styles'

const DEFAULT_STR = {
  title: 'Increase Deposit Limits',
  info: 'Your current deposit limits will be increased by 2X',
  note: 'By clicking Submit, I agree to PokerBaazi’s T&C of responsible gaming',
  button: 'SUBMIT REQUEST'
}

interface ModalProps {}

export const Modal = memo(forwardRef((props: ModalProps, ref) => {
  const [isVisible, setIsVisible] = useState(false)
  const onModalHide = () => { setIsVisible(false) }
  const onSubmit = useRef(onModalHide)
  const textObj = useRef(DEFAULT_STR)
  const setModalVisibility = useRef((bool, str = DEFAULT_STR, cb = () => {}) => {
    textObj.current = str
    onSubmit.current = () => {
      cb()
      onModalHide()
    }
    setIsVisible(bool)
  }).current

  useImperativeHandle(ref, () => ({ setModalVisibility }))

  return (
    <SwipeModal
      tag={'CashierResponsibleGamingModal'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'top'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
    >
      <View style={styles.Container} >
        <View style={styles.AlertIconContainer}>
          <IncreaseLimitIcon height={70} width={70} />
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <CustomText style={styles.TitleText}>{textObj.current.title}</CustomText>
            <CustomText style={styles.InfoText}>{textObj.current.info}</CustomText>
            {textObj.current.note && <CustomText style={styles.NoteText}>{textObj.current.note}</CustomText>}
            <CustomTouchableOpacity onPress={onSubmit.current} style={styles.ButtonContainer}>
              <CustomText style={styles.ButtonText}>{textObj.current.button}</CustomText>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
}))
