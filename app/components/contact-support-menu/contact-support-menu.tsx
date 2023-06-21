import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { useFocusEffect } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import Reanimated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import Modal from 'react-native-modal'

import { deeplinkNavigate, Device, TRACK_EVENTS, trackEventCleverTap, animateTiming, REDIRECTION_TYPE } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { config } from '@config'

import { CustomPressable, CustomReanimatedText, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { styles } from './contact-support-menu.styles'

const BUTTON_STATE = {
  SMALL: 0,
  LARGE: 1,
}

const MENU_STATE = {
  CLOSE: 0,
  OPEN: 1,
}

const DURATION = 250

interface SupportMenuProps {
  isSupportCallAllowed: boolean
  onClose?: () => void
}

const SupportMenu = forwardRef((props:SupportMenuProps, ref) => {
  const { isSupportCallAllowed, onClose } = props

  const navigation = useNavigation()
  const store = useStores()

  const [isVisible, setVisible] = useState(false)
  const menuVisibility = useSharedValue(1, true)

  const animateMenu = async (isVisible) => {
    if (isVisible) {
      setVisible(true)
      await animateTiming(menuVisibility, MENU_STATE.OPEN, { duration: DURATION })
    } else {
      await animateTiming(menuVisibility, MENU_STATE.CLOSE, { duration: DURATION })
      setVisible(false)
    }
  }

  const show = () => animateMenu(true)
  const hide = () => animateMenu(false)

  const onClosePress = () => {
    hide()
    onClose?.()
  }

  const onCallPress = useRef(() => {
    onClosePress()
    const { supportConfig } = store.AppStaticConfigStore
    const navigationItem = {
      redirectionType: REDIRECTION_TYPE.DIAL_NUMBER,
      redirectionParams: {
        redirectionUrl: supportConfig.supportCallNumber,
      }
    }
    deeplinkNavigate(navigation, navigationItem, store)
    trackEventCleverTap(TRACK_EVENTS.CALL_TO_HELP_BUTTON_CLICKED, store.AuthStore)
  }).current

  const onMailPress = useRef(() => {
    onClosePress()
    const { supportConfig } = store.AppStaticConfigStore
    const navigationItem = {
      redirectionType: REDIRECTION_TYPE.SEND_MAIL,
      redirectionParams: {
        redirectionUrl: supportConfig.supportEmail || config.SUPPORT_CONFIG.EMAIL_ID,
      }
    }
    deeplinkNavigate(navigation, navigationItem, store)
  }).current

  const onChatPress = () => {
    onClosePress()
    deeplinkNavigate(navigation, { redirectionType: REDIRECTION_TYPE.CHAT_BOT }, store)
    trackEventCleverTap(TRACK_EVENTS.CHAT_WITH_US_BUTTON_CLICKED, store.AuthStore)
  }

  const menuItems = useMemo(() => {

    const items = [
      { key: 'mail', title: 'Write to us', icon: 'icon-mail', iconSize: 18, iconColor: colors.palette.blue67, style: styles.MenuIcon, onPress: onMailPress },
      { key: 'chat', title: 'Chat with us', icon: 'icon-chat', iconSize: 18, iconColor: colors.palette.blue67, style: styles.MenuIcon, onPress: onChatPress }
    ]

    if (isSupportCallAllowed) {
      items.push({ key: 'call', title: 'Talk to us', icon: 'icon-call', iconSize: 18, iconColor: colors.palette.blue67, style: styles.MenuIcon, onPress: onCallPress })
    }

    items.push({ key: 'close', title: '', icon: 'icon-cross-round', iconSize: 18, iconColor: colors.palette.white, style: styles.CrossIcon, onPress: onClosePress })

    return items

  }, [isSupportCallAllowed])

  const itemStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scaleY: menuVisibility.value }
      ]
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) return null

  return (
    <Modal
      isVisible={true}
      style={styles.SupportMenuContainer}
      animationIn={'fadeIn'}
      animationOut={'fadeOut'}
      animationInTiming={DURATION}
      animationOutTiming={DURATION}
      onBackButtonPress={onClosePress}
      onBackdropPress={onClosePress}
    >
      {
        menuItems.map(menuItem => {
          return (
            <CustomTouchableOpacity key={menuItem.key} style={styles.MenuItemContainer} onPress={menuItem.onPress}>
              <Reanimated.View style={[styles.MenuItemContainer, itemStyle]}>
                <CustomText style={styles.MenuTitle}>{menuItem.title}</CustomText>
                <View style={menuItem.style}>
                  <Icon name={menuItem.icon} size={menuItem.iconSize} color={menuItem.iconColor} />
                </View>
              </Reanimated.View>
            </CustomTouchableOpacity>
          )
        })
      }
    </Modal>
  )
})

export const ContactSupportMenu = observer(({ isCallEnabled = false, isFullButtonVisible = true }: any) => {

  const store = useStores()
  const { isSupportCallAllowed } = store.UserStore
  const isCallAllowed = isCallEnabled && isSupportCallAllowed

  const buttonStateAnimated = useSharedValue(BUTTON_STATE.LARGE, true)

  const supportMenuRef = useRef(null)

  const textStyle = useAnimatedStyle(() => {
    return {
      width: 75 * buttonStateAnimated.value
    }
  }, [])

  const animateButton = useRef(async (isLarge) => {
    if (isLarge) {
      await animateTiming(buttonStateAnimated, BUTTON_STATE.LARGE, { duration: DURATION })
    } else {
      await animateTiming(buttonStateAnimated, BUTTON_STATE.SMALL, { duration: DURATION })
    }
  }).current

  const onPress = useRef(async () => {
    await animateButton(false)
    supportMenuRef.current?.show()
  }).current

  useFocusEffect(useCallback(() => {
    return () => supportMenuRef.current?.hide()
  }, []))

  useEffect(() => {
    animateButton(isFullButtonVisible)
  }, [isFullButtonVisible])

  return (
    <>
      {store.AuthStore.userNickname && Device.isFull ? (
        <>
          <CustomPressable
            hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
            onPress={onPress}
            style={styles.SupportButtonContainer}
          >
            <Icon name={'icon-support'} size={25} color={colors.palette.blue67}/>
            <CustomReanimatedText style={[styles.SupportLabel, textStyle]} numberOfLines={1}>Contact us</CustomReanimatedText>
          </CustomPressable>

          <SupportMenu ref={supportMenuRef} isSupportCallAllowed={isCallAllowed}/>

        </>
      ) : null}
    </>
  )
})
