import * as React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { SwipeModal } from '../../../swipe-modal/swipe-modal'
import { styles } from './dialog.style'
import InfoIcon from '../../assets/alert-info-icon.svg'
import { useState } from 'react'

interface DialogProps {
  header: string
  message: string
  note?: string
  cb?: any
  remove: Function
}

export const Dialog: React.FunctionComponent<DialogProps> = (props) => {
  const { header, message, note, cb = () => {}, remove } = props
  const [isVisible, setIsvisible] = useState(true)

  const onConfirm = () => {
    setIsvisible(false)
    cb()
    setTimeout(remove, 250)
  }
  const onModalHide = () => {
    setIsvisible(false)
    remove()
  }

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
          <InfoIcon height={76} width={76} />
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <Text style={styles.TitleText}>{header}</Text>
            <Text style={styles.InfoText}>{message}</Text>
            {note && <Text style={styles.NoteText}>{note}</Text>}
            <TouchableOpacity onPress={onConfirm} style={styles.ButtonContainer}>
              <Text style={styles.ButtonText}>OKAY</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
}
