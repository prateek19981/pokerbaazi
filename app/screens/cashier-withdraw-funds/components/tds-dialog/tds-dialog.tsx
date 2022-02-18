import React, { useEffect, useState } from 'react'
import { View, Text } from 'react-native'

import { CustomTouchableOpacity, SwipeModal } from '@components'
import { useStores } from '@models'
import { AppHaptics } from '@utils'

import TdsInfoIcon from '../../assets/info-icon-tds-alert.svg'

import { makeStyles } from './tds-dialog.style'
import { useTheme } from '@theme'

interface DialogProps {
  header: string
  show: boolean
  data: any
  buttons: any
  onClose?: () => void
  note?: string
}

export const TdsDialog: React.FunctionComponent<DialogProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { header, note, show = false, onClose = () => {}, data = [], buttons = [] } = props
  const store = useStores()
  const [isVisible, setVisible] = useState(show)

  useEffect(() => {
    (async () => {
      if (store.PokerTables.isVibrationSelected) {
        await AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
      }
    })()
  }, [])

  useEffect(() => {
    setVisible(show)
  }, [show])

  const close = () => {
    onClose()
    setVisible(false)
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
    </SwipeModal>
  )
}
