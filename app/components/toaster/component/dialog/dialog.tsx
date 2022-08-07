import React, { useEffect, useState } from 'react'
import { View, Text, FlatList } from 'react-native'

import { fonts, useTheme } from '@theme'
import { useStores } from '@models'
import { AppHaptics } from '@utils'

import { CustomTouchableOpacity } from '../../../custom-touchable-opacity'
import { SwipeModal } from '../../../swipe-modal'

import BlueInfoIcon from '../../assets/blue-info-icon.svg'
import OrangeInfoIcon from '../../assets/orange-info-icon.svg'
import SuccessInfoIcon from '../../assets/success-info-icon.svg'

import { makeStyles } from './dialog.style'
import SorryIcon from '../../assets/sorry-icon.svg'
import BonusAppliedIcon from '../../assets/post_signup_bonus_code.svg'

interface DialogMessageItem {
  label: string,
  description: string,
  labelStyle?: any,
  descriptionStyle?: any
}

interface DialogProps {
  header: string
  message: string | DialogMessageItem[]
  status: string
  note?: string
  buttons?: any
  backdropPressDisabled?: boolean
  remove: FunctionType,
  style?: any
}

const DEFAULT_BUTTON = [{ actionText: 'OKAY', action: () => {} }]

const getInfoIcon = (status) => {
  switch (status) {
    case 'requested': return <OrangeInfoIcon height={76} width={76}/>
    case 'failure': return <OrangeInfoIcon height={76} width={76}/>
    case 'success': return <SuccessInfoIcon height={76} width={76}/>
    case 'sorry': return <SorryIcon height={76} width={76}/>
    case 'bonusCodeApplied': return <BonusAppliedIcon height={76} width={76}/>
    default: return <BlueInfoIcon height={76} width={76}/>
  }
}

export const Dialog: React.FunctionComponent<DialogProps> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { header, message, status, note, remove, style, backdropPressDisabled } = props
  const buttons = props.buttons?.length > 0 ? props.buttons : DEFAULT_BUTTON
  const store = useStores()
  const [isVisible, setVisible] = useState(true)
  const isTextMessage = typeof message === 'string'
  const isObjectTypeMessage = typeof message === 'object'
  const description = isTextMessage && message.split('\n')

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
    if (!backdropPressDisabled) {
      setVisible(false)
      removeDialogFromStore()
    }
  }

  const styledText = (text) => {
    const textArr = text.split('**')
    const updatedText = []
    for (let i = 0; i < textArr.length; i++) {
      if (i % 2 !== 0) {
        updatedText.push(<Text key={i} style={[{ fontFamily: fonts.medium }, style]}>{textArr[i]}</Text>)
      } else {
        updatedText.push(<Text key={i}>{textArr[i]}</Text>)
      }
    }
    return updatedText
  }

  const listItem = ({ item, index }) => {
    return (
      <View key={`${item?.label}-${index}`} style={styles.ListItemWrapper}>
        <Text style={[styles.ListItemLabelText, item?.labelStyle]}>{item?.label}</Text>
        <Text style={[styles.ListItemDescriptionText, item?.descriptionStyle]}>{item?.description}</Text>
      </View>
    )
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
          {getInfoIcon(status)}
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <Text style={styles.TitleText}>{header}</Text>
            {description && description.map((text, index) => {
              return <Text key={index} style={styles.InfoText}>{styledText(text)}</Text>
            })}
            {isObjectTypeMessage && (
              <FlatList
                style={styles.MessageListContainer}
                data={message}
                renderItem={listItem}
                keyExtractor={(item, index) => `${item?.label}-${index}`}
              />
            )}
            {!!note && <Text style={styles.NoteText}>{note}</Text>}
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
