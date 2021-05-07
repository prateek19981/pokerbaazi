import * as React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { SwipeModal } from '../../../swipe-modal/swipe-modal'
import { styles } from './dialog.style'
import BlueInfoIcon from '../../assets/blue-info-icon.svg'
import OrangeInfoIcon from '../../assets/orange-info-icon.svg'
import SuccessInfoIcon from '../../assets/success-info-icon.svg'
import { useEffect, useState } from 'react'
import { fonts } from '@theme'
import * as Haptics from 'expo-haptics'
import { useStores } from '@models'

interface DialogProps {
  header: string
  message: string
  status: string
  note?: string
  buttons?: any
  remove: Function
}

const DEFAULT_BUTTON = [{ actionText: 'OKAY', action: () => {} }]

const getInfoIcon = (status) => {
  switch (status) {
    case 'requested': return OrangeInfoIcon
    case 'failure': return OrangeInfoIcon
    case 'success': return SuccessInfoIcon
    default: return BlueInfoIcon
  }
}

export const Dialog: React.FunctionComponent<DialogProps> = (props) => {
  const { header, message, status, note, remove } = props
  const buttons = props.buttons?.length > 0 ? props.buttons : DEFAULT_BUTTON
  const store = useStores()
  const [isVisible, setIsvisible] = useState(true)
  const InfoIcon = getInfoIcon(status)

  const description = message.split('\n')

  useEffect(() => {
    (async () => {
      if (store.PokerTables.isVibrationSelected) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
      } })()
  }, [])

  const removeDialogFromStore = () => {
    setTimeout(remove, 250)
  }

  const onConfirm = (action = () => {}) => {
    setIsvisible(false)
    action()
    removeDialogFromStore()
  }
  const onModalHide = () => {
    setIsvisible(false)
    removeDialogFromStore()
  }

  const styledText = (text) => {
    const textArr = text.split('**')
    const updatedText = []
    for (let i = 0; i < textArr.length; i++) {
      if (i % 2 !== 0) {
        updatedText.push(<Text key={i} style={{ fontFamily: fonts.medium }}>{textArr[i]}</Text>)
      } else {
        updatedText.push(<Text key={i}>{textArr[i]}</Text>)
      }
    }
    return updatedText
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
            <View>
              <Text style={styles.TitleText}>{header}</Text>
              {description.map((text, index) => {
                return <Text key={index} style={styles.InfoText}>{styledText(text)}</Text>
              })}
              {note && <Text style={styles.NoteText}>{note}</Text>}
            </View>
            <View style={styles.ButtonWrraper}>
              {buttons.map(({ actionText, action, style }, index) => {
                const { button, text } = style || {}
                return (
                  <TouchableOpacity key={actionText} onPress={ () => onConfirm(action)} style={[styles.ButtonContainer, index !== 0 && styles.ButtonsBetweenMargin, button]}>
                    <Text style={[styles.ButtonText, text]}>{actionText || 'OKAY'}</Text>
                  </TouchableOpacity>
                )
              })}
            </View>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
}
