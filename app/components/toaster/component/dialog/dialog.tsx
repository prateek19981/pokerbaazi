import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'

import { fonts, useTheme } from '@theme'
import { useStores } from '@models'
import { AppHaptics } from '@utils'

import { CustomText, CustomTouchableOpacity } from '../../../custom-native-components'
import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'

import BlueInfoIcon from '../../assets/blue-info-icon.svg'
import OrangeInfoIcon from '../../assets/orange-info-icon.svg'
import SuccessInfoIcon from '../../assets/success-info-icon.svg'
import SorryIcon from '../../assets/sorry-icon.svg'
import BonusAppliedIcon from '../../assets/post_signup_bonus_code.svg'

import { makeStyles } from './dialog.style'

interface DialogMessageItem {
  label: string,
  description: string,
  labelStyle?: any,
  descriptionStyle?: any
}

export interface DialogProps {
  id: string
  header: string
  message: string | DialogMessageItem[]
  status: string
  note?: string
  buttons?: any
  backdropPressDisabled?: boolean
  remove?: FunctionType,
  disableDark?: boolean,
  style?: any
}

const DEFAULT_BUTTON = [{ actionText: 'OKAY', action: () => {} }]

const getInfoIcon = (status: string) => {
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
  const { header, message, status, note, remove, style, backdropPressDisabled, disableDark = false } = props
  const isDarkTheme = disableDark ? false : isDark
  const styles = makeStyles(colors, isDarkTheme)
  const buttons = props.buttons?.length > 0 ? props.buttons : DEFAULT_BUTTON
  const store = useStores()
  const [isVisible, setVisible] = useState(true)
  const isTextMessage = typeof message === 'string'
  const isObjectTypeMessage = typeof message === 'object'
  const description = isTextMessage && message.split('\n')

  useEffect(() => {
    if (store.PokerTables.isVibrationSelected) {
      AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
    }
  }, [])

  const removeDialogFromStore = () => {
    remove && setTimeout(remove, 250)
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

  const styledText = (text: string) => {
    const textArr = text.split('**')
    const updatedText: React.JSX.Element[] = []
    for (let i = 0; i < textArr.length; i++) {
      if (i % 2 !== 0) {
        updatedText.push(<CustomText key={i} style={[{ fontFamily: fonts.medium }, style]}>{textArr[i]}</CustomText>)
      } else {
        updatedText.push(<CustomText key={i}>{textArr[i]}</CustomText>)
      }
    }
    return updatedText
  }

  const listItem = ({ item, index }) => {
    return (
      <View key={`${item?.label}-${index}`} style={styles.ListItemWrapper}>
        <CustomText style={[styles.ListItemLabelText, item?.labelStyle]}>{item?.label}</CustomText>
        <CustomText style={[styles.ListItemDescriptionText, item?.descriptionStyle]}>{item?.description}</CustomText>
      </View>
    )
  }

  return (
    <SwipeModal
      enableSwipe={false}
      tag={'ToasterDialog'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'top'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
    >
      <>
        <View style={styles.AlertIconContainer}>
          {getInfoIcon(status)}
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            {header ? <CustomText style={styles.TitleText}>{header}</CustomText> : null}
            {description && description.map((text, index) => {
              return <CustomText key={index} style={styles.InfoText}>{styledText(text)}</CustomText>
            })}
            {isObjectTypeMessage && (
              <FlatList
                style={styles.MessageListContainer}
                data={message}
                renderItem={listItem}
                keyExtractor={(item, index) => `${item?.label}-${index}`}
              />
            )}
            {!!note && <CustomText style={styles.NoteText}>{note}</CustomText>}
            <View style={styles.ButtonWrapper}>
              {buttons.map(({ actionText, action, style }, index: number) => {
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
      </>
    </SwipeModal>
  )
}
