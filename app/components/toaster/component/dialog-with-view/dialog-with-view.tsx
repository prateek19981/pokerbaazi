import React, { useEffect, useState } from 'react'
import { View } from 'react-native'

import { useStores } from '@models'
import { AppHaptics } from '@utils'

import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { CustomText, CustomTouchableOpacity } from '../../../custom-native-components'

import BlueInfoIcon from '../../assets/blue-info-icon.svg'
import OrangeInfoIcon from '../../assets/orange-info-icon.svg'
import SuccessInfoIcon from '../../assets/success-info-icon.svg'
import Ticket from '../../assets/ticket-icon.svg'
import SettingsIcon from '../../assets/settings-info-blue.svg'
import { useTheme } from '@theme'
import { makeStyles } from './dialog-with-view.style'
import { DIALOG_STATE } from '@constants'

interface DialogWithViewMessageItem {
  label: string,
  description: string,
  labelStyle?: any,
  descriptionStyle?: any
}

interface DialogWithViewProps {
  header: string
  message?: string | DialogWithViewMessageItem[]
  status: string
  note?: string
  buttons?: any
  remove: any
  style?: any
  renderCustomView: any
}

const DEFAULT_BUTTON = [{ actionText: 'OKAY', action: () => {} }]

const getInfoIcon = (status) => {
  switch (status) {
    case 'requested': return <OrangeInfoIcon height={76} width={76}/>
    case 'failure': return <OrangeInfoIcon height={76} width={76}/>
    case 'success': return <SuccessInfoIcon height={76} width={76}/>
    case 'tourneyTicket': return <Ticket height={76} width={76}/>
    case DIALOG_STATE.SETTINGS: return <SettingsIcon height={76} width={76}/>
    default: return <BlueInfoIcon height={76} width={76}/>
  }
}

export const DialogWithView: React.FunctionComponent<DialogWithViewProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { header, status, note, remove, renderCustomView } = props
  const buttons = props.buttons?.length > 0 ? props.buttons : DEFAULT_BUTTON
  const store = useStores()
  const [isVisible, setVisible] = useState(true)

  useEffect(() => {
    (async () => {
      if (store.PokerTables.isVibrationSelected) {
        await AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
      } })()
  }, [])

  const removeDialogFromStore = () => {
    setTimeout(remove, 250)
  }

  const onConfirm = (action = () => {}) => {
    setVisible(false)
    action()
    removeDialogFromStore()
  }
  const onModalHide = () => {
    setVisible(false)
    removeDialogFromStore()
  }

  return (
    <SwipeModal
      tag={'ToasterDialogWithView'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'top'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      enableSwipe={false}
    >
      <View style={styles.Container} >
        <View style={styles.AlertIconContainer}>
          {getInfoIcon(status)}
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <CustomText style={styles.TitleText}>{header}</CustomText>
            {renderCustomView && renderCustomView()}
            {!!note && <CustomText style={styles.NoteText}>{note}</CustomText>}
            <View style={styles.ButtonWrapper}>
              {buttons.map(({ actionText, action, style }, index) => {
                const { button, text } = style || {}
                return (
                  <CustomTouchableOpacity key={actionText} onPress={ () => onConfirm(action)} style={[styles.ButtonContainer, index !== 0 && styles.ButtonsBetweenMargin, button]}>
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
