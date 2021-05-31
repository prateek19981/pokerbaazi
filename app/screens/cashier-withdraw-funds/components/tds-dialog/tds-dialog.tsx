import * as React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { SwipeModal } from '../../../../components'
import { styles } from './tds-dialog.style'
import TdsInfoIcon from '../../assets/info-icon-tds-alert.svg'
import { useEffect, useState } from 'react'
import { fonts } from '@theme'
import { useStores } from '@models'
import { AppHaptics } from '@utils'

interface DialogProps {
  header: string
  show: boolean
  data: any
  buttons: any
  onClose?: () => void
  note?: string
}

const DEFAULT_BUTTON = [{ actionText: 'OKAY', action: () => {} }]

export const TdsDialog: React.FunctionComponent<DialogProps> = (props) => {
  const { header, note, show = false, onClose = () => {}, data = [], buttons = [] } = props
  const store = useStores()
  const [isVisible, setIsvisible] = useState(show)

  useEffect(() => {
    (async () => {
      if (store.PokerTables.isVibrationSelected) {
        await AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
      }
    })()
  }, [])

  useEffect(() => {
    setIsvisible(show)
  }, [show])

  const close = () => {
    onClose()
    setIsvisible(false)
  }

  const onConfirm = (action = () => {}) => {
    close()
    action()
  }

  return (
    <SwipeModal
      isVisible={isVisible}
      onBackdropPress={close}
      slideDirection={'top'}
      onModalHide={close}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
    >
      <View style={styles.Container} >
        <View style={styles.AlertIconContainer}>
          <TdsInfoIcon height={76} width={76} />
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <View>
              <Text style={styles.TitleText}>{header}</Text>
              <View style={styles.DataContainer}>
                {data.map(({ info, value }, index) => {
                  return (
                    <View key={index}>
                      {!!info && <Text style={styles.InfoText}>{info}</Text>}
                      {!!value && <Text style={styles.InfoValueText}>{value}</Text>}
                    </View>
                  )
                })}
              </View>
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
