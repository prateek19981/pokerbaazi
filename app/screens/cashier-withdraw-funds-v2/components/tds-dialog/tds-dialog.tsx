import React, { useEffect, useState } from 'react'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity, SwipeModal } from '@components'
import { useStores } from '@models'
import { AppHaptics } from '@utils'
import { useTheme } from '@theme'

import { SVGS } from '@assets'
import { makeStyles } from './tds-dialog.style'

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
      tag={'CashierWithdrawFundsTDSDialog'}
      isVisible={isVisible}
      onBackdropPress={close}
      slideDirection={'top'}
      onModalHide={close}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
    >
      <View style={styles.Container}>
        <View style={styles.AlertIconContainer}>
          <SVGS.InfoIconTdsAlert height={76} width={76} />
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <View>
              <CustomText style={styles.TitleText}>{header}</CustomText>
              <View style={styles.DataContainer}>
                {data.map(({ info, value }, index) => {
                  return (
                    <View key={index}>
                      {!!info && <CustomText style={styles.InfoText}>{info}</CustomText>}
                      {!!value && <CustomText style={styles.InfoValueText}>{value}</CustomText>}
                    </View>
                  )
                })}
              </View>
              {note && <CustomText style={styles.NoteText}>{note}</CustomText>}
            </View>
            <View style={styles.ButtonWrapper}>
              {buttons.map(({ actionText, action, style }, index) => {
                const { button, text } = style || {}
                return (
                  <CustomTouchableOpacity
                    key={actionText}
                    onPress={() => onConfirm(action)}
                    style={[styles.ButtonContainer, index !== 0 && styles.ButtonsBetweenMargin, button]}
                  >
                    <CustomText style={[styles.ButtonText, text]}>{actionText || 'OKAY'}</CustomText>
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
