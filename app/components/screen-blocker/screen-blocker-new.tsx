import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { useTheme } from '@theme'
import { Device, images, randomNumberGenerator } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { AppLogo } from '../app-logo'

import { ScreenBlockerProps, ScreenBlockerRef } from './screen-blocker.props'
import { makeStyles } from './screen-blocker.styles'
import { BlurView } from '@react-native-community/blur'

const MESSAGE_DEBOUNCE = 5000
export const ScreenBlockerNew = memo(forwardRef((props: ScreenBlockerProps, ref:Ref<ScreenBlockerRef>) => {

  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    timeout,
    buttonText = 'Close',
    onOpen,
    onClose,
    onTimeout,
    onButtonPress
  } = props

  const timeoutRef = useRef<any>(null)
  const messageTimestampRef = useRef(0)

  const [blockerFairPlayMessage, setBlockerFairPlayMessage] = useState(translate('pokerTable.fairPlayMessage'))
  const [blockerMessage, setBlockerMessage] = useState(translate('pokerTable.initialising'))
  const [isButtonVisible, setIsButtonVisible] = useState(false)
  const [isBlockerVisible, setIsBlockerVisible] = useState(false)

  const showButton = useCallback(() => {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    if (!isButtonVisible) {
      setIsButtonVisible(true)
    }
  }, [isButtonVisible])

  const hideButton = useCallback(() => {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    if (isButtonVisible) {
      setIsButtonVisible(false)
    }
  }, [isButtonVisible])

  const show = useCallback((message = 'Initializing...') => {
    !!onOpen && onOpen()

    if (blockerMessage !== String(message)) {
      setBlockerMessage(String(message))
    }

    if (!timeoutRef.current && timeout && onTimeout) {
      timeoutRef.current = setTimeout(onTimeout, timeout)
    }
    const loaderMessages = store.AppStaticConfigStore.loaderConfig?.loaderMessages || []

    if (Date.now() - messageTimestampRef?.current > MESSAGE_DEBOUNCE && loaderMessages.length) {
      const randomIndex = randomNumberGenerator(0, loaderMessages.length - 1)
      if (blockerFairPlayMessage !== String(loaderMessages[randomIndex])) {
        setBlockerFairPlayMessage(String(loaderMessages[randomIndex]))
      }
      messageTimestampRef.current = Date.now()
    }

    if (!isBlockerVisible) {
      setIsBlockerVisible(true)
    }

  }, [isBlockerVisible, blockerMessage])

  const hide = useCallback(() => {

    !!onClose && onClose()
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null

    if (isBlockerVisible) {
      setIsBlockerVisible(false)
    }

    hideButton()

  }, [isBlockerVisible])

  useEffect(() => {
    return () => {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide, showButton, hideButton }))

  if (!isBlockerVisible) {
    return null
  }

  return (
    <View style={[styles.Container, Device.isAndroid && { backgroundColor }]}>
      {Device.isIOS ? <BlurView style={styles.BlurView} blurType={'dark'} blurAmount={10}/> : null}

      <AppLogo pbIcon={'white'} showSubTitle={false} containerStyle={styles.AppLogoContainer}/>
      <ActivityIndicator color={colors.palette.white} size={'large'} />

      <CustomText style={styles.MessageText}>{blockerMessage}</CustomText>

      <View style={styles.FairPlayContainer}>
        <CustomImage style={styles.BulbImage} source={images['image_bulb']}/>
        <CustomText style={styles.FairPlayText}>{blockerFairPlayMessage}</CustomText>
      </View>

      <View style={styles.BottomViewContainer}>
        <View style={styles.SecuredByContainer}>
          <CustomImage source={images.tick_circle} style={styles.TickIcon}/>
          <CustomText style={styles.SecuredByText}>{translate('pokerTable.securedBy')}</CustomText>
        </View>
        <CustomImage style={styles.FairPlayImage} source={images.baazi_fair_play} resizeMode={'contain'}/>
        <View style={styles.ButtonContainer}>
          {isButtonVisible
            ? <CustomTouchableOpacity style={styles.Button} onPress={onButtonPress}>
                <CustomText style={styles.ButtonText}>{buttonText}</CustomText>
              </CustomTouchableOpacity>
            : null
          }
        </View>
      </View>
    </View>
  )
}))
