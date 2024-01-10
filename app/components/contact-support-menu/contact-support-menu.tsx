import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { useFocusEffect } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import Reanimated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import Modal from 'react-native-modal'

import { animateTiming, deeplinkNavigate, Device, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { config } from '@config'

import {
  AnimationType,
  CustomPressable,
  CustomReanimatedText,
  CustomShadowedView,
  CustomText,
  CustomTouchableOpacity,
} from '../custom-native-components'
import { Icon } from '../icon'

import { makeStyles } from './contact-support-menu.styles'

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

  const { isDark, colors } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const [isVisible, setVisible] = useState(false)
  const menuVisibility = useSharedValue(1, true)

  const animateMenu = async (isVisible: boolean) => {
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
      { key: 'mail', title: 'Write to us', icon: 'icon-mail', iconSize: 18, iconColor: colors.inverseWhiteBlackColor, style: styles.Icon, onPress: onMailPress },
      { key: 'chat', title: 'Chat with us', icon: 'icon-chat', iconSize: 18, iconColor: colors.inverseWhiteBlackColor, style: styles.Icon, onPress: onChatPress }
    ]

    if (isSupportCallAllowed) {
      items.push({ key: 'call', title: 'Talk to us', icon: 'icon-call', iconSize: 18, iconColor: colors.inverseWhiteBlackColor, style: styles.Icon, onPress: onCallPress })
    }

    items.push({ key: 'close', title: '', icon: 'icon-cross-round', iconSize: 18, iconColor: colors.inverseWhiteBlackColor, style: { ...styles.Icon, ...styles.CrossIcon }, onPress: onClosePress })

    return items

  }, [isSupportCallAllowed, isDark])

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
      backdropColor={colors.palette.transparent}
    >
      {
        menuItems.map(menuItem => {
          return (
            <CustomTouchableOpacity key={menuItem.key} style={styles.MenuItemContainer} onPress={menuItem.onPress}>
              <Reanimated.View style={[styles.MenuItemContainer, styles.MenuItemContainerView, itemStyle]}>
                <View style={menuItem.style}>
                  <Icon name={menuItem.icon} size={menuItem.iconSize} color={menuItem.iconColor} />
                </View>
                {menuItem.title ? <CustomText style={styles.MenuTitle}>{menuItem.title}</CustomText> : null}
              </Reanimated.View>
            </CustomTouchableOpacity>
          )
        })
      }
    </Modal>
  )
})

export const ContactSupportMenu = observer(({ isCallEnabled = false, isFullButtonVisible = true }: any) => {

  const { isDark, colors } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { isSupportCallAllowed } = store.UserStore
  const isCallAllowed = isCallEnabled && isSupportCallAllowed

  const isLarge = useSharedValue(0, true)

  const supportMenuRef = useRef(null)

  const textStyle = useAnimatedStyle(() => {
    const opacity = interpolate(isLarge.value, [0, 1], [0, 1])
    return { opacity }
  }, [])

  const containerStyle = useAnimatedStyle(() => {
    const width = interpolate(isLarge.value, [0, 1], [50, 135])
    return { width }
  }, [])

  const animateButton = useRef(async (isFullButtonVisible: boolean) => {
    await animateTiming(isLarge, isFullButtonVisible ? 1 : 0, { duration: DURATION })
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
          <CustomShadowedView>
            <CustomPressable
              useRn={false}
              animated={true}
              animationType={AnimationType.OPACITY}
              hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
              onPress={onPress}
              activeOpacity={0.85}
              style={[styles.SupportButtonContainer, containerStyle]}
            >
              <View style={styles.IconContainer}>
                <Icon name={'icon-support'} size={25} color={colors.inverseWhiteBlackColor}/>
              </View>
              <CustomReanimatedText style={[styles.SupportLabel, textStyle]} numberOfLines={1}>Contact us</CustomReanimatedText>
            </CustomPressable>
          </CustomShadowedView>

          <SupportMenu ref={supportMenuRef} isSupportCallAllowed={isCallAllowed}/>

        </>
      ) : null}
    </>
  )
})
