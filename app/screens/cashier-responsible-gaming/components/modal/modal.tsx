import * as React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { SwipeModal } from '@components'
import { styles } from './modal.styles'
import IncreaseLimitIcon from '../../assets/decrease-limit-popup.svg'
import { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'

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
            <Text style={styles.TitleText}>{textObj.current.title}</Text>
            <Text style={styles.InfoText}>{textObj.current.info}</Text>
            {textObj.current.note && <Text style={styles.NoteText}>{textObj.current.note}</Text>}
            <TouchableOpacity onPress={onSubmit.current} style={styles.ButtonContainer}>
              <Text style={styles.ButtonText}>{textObj.current.button}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
}))
