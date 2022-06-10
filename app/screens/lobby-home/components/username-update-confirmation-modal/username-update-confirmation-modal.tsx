import React, { useEffect } from 'react'
import { View, Text } from 'react-native'

import { useStores } from '@models'
import { AppHaptics } from '@utils'
import { CustomTouchableOpacity, SwipeModal } from '@components'

import OrangeInfoIcon from '../../../../components/toaster/assets/orange-info-icon.svg'

import { styles } from './username-update-confirmation-modal.styles'


interface DialogWithViewProps {
  header: string
  note?: string
  buttons?: any
  style?: any
  isVisible: boolean
  setVisible: (status: boolean) => void
}

const DEFAULT_BUTTON = [{ actionText: 'OKAY', action: () => {} }]


export const UsernameUpdateConfirmationModal: React.FunctionComponent<DialogWithViewProps> = (props) => {
  const { header, note, isVisible= false, setVisible } = props
  const buttons = props.buttons?.length > 0 ? props.buttons : DEFAULT_BUTTON
  const store = useStores()

  useEffect(() => {
    (async () => {
      if (store.PokerTables.isVibrationSelected) {
        await AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
      } })()
  }, [])


  const onConfirm = (action = () => {}) => {
    setVisible(false)
    action()
  }
  const onModalHide = () => {
    // setVisible(false)
  }

  const ModalContent = () => (
    <View style={styles.Container} >
        <View style={styles.AlertIconContainer}>
            <OrangeInfoIcon height={76} width={76}/>
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <Text style={styles.TitleText}>{header}</Text>
            {!!note ?
                <View style={styles.NoteContainer}>
                    <Text style={styles.NoteText}>{note}</Text>
                </View> : null
            }
            <View style={styles.ButtonWrapper}>
              {buttons.map(({ actionText, action, style }, index) => {
                const { button, text } = style || {}
                return (
                  <CustomTouchableOpacity key={actionText} onPress={ () => onConfirm(action)} style={[styles.ButtonContainer, index !== 0 && styles.ButtonsBetweenMargin, button]}>
                    <Text style={[styles.ButtonText, text]}>{actionText || 'OKAY'}</Text>
                  </CustomTouchableOpacity>
                )
              })}
            </View>
          </View>
        </View>
      </View>
  )

  return (
    <SwipeModal
      enableSwipe={false}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'top'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
    >
      <ModalContent />
    </SwipeModal>
  )
}
