import { getImage } from '@assets'
import { useStores } from '@models'
import { BlurView } from '@react-native-community/blur'
import { colors as defaultColors } from '@theme'

import { translate } from '@translate'
import { Device, images, randomNumberGenerator } from '@utils'
import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { AppLogo } from '../app-logo'

import { CustomFastText, CustomImage, CustomTouchableOpacity } from '../custom-native-components'

import { styles } from './screen-blocker.styles'

const MESSAGE_DEBOUNCE = 5000

type BlockerType = 'cash' | 'tourney' | 'sng'

export interface ScreenBlockerRef {
  show: (message: string, force?: boolean) => void
  hide: () => void
  showButton: () => void
  hideButton: () => void
}

interface ScreenBlockerProps {
  message?: string
  defaultVisible?: boolean
  buttonText?: string
  timeout?: number
  type?: BlockerType
  backgroundColor?: string
  onOpen?: () => void
  onClose?: () => void
  onTimeout?: () => void
  onButtonPress?: () => void
}

export const ScreenBlockerNew = memo(forwardRef((props: ScreenBlockerProps, ref: Ref<ScreenBlockerRef>) => {
  const store = useStores()

  const {
    backgroundColor = defaultColors.palette.black60,
    timeout,
    buttonText = 'Close',
    onOpen,
    onClose,
    onTimeout,
    onButtonPress
  } = props

  const timeoutRef = useRef<Timeout>(null)
  const messageTimestampRef = useRef(0)

  const [blockerFairPlayMessage, setBlockerFairPlayMessage] = useState(translate('pokerTable.fairPlayMessage'))
  const [blockerMessage, setBlockerMessage] = useState(translate('pokerTable.initialising'))
  const [isButtonVisible, setIsButtonVisible] = useState(false)
  const [isBlockerVisible, setIsBlockerVisible] = useState(false)

  const resetTimeout = useRef(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }).current

  const showButton = useRef(() => {
    resetTimeout()
    setIsButtonVisible(true)
  }).current

  const hideButton = useRef(() => {
    resetTimeout()
    setIsButtonVisible(false)
  }).current

  const show = useCallback((message = 'Initializing...', force = false) => {
    !!onOpen && onOpen()

    // set message only if fisrt time blocker appears or its force
    if (!isBlockerVisible || force) {
      setBlockerMessage(String(message))
    }

    hideButton()

    if (!timeoutRef.current && timeout && onTimeout) {
      timeoutRef.current = setTimeout(onTimeout, timeout)
    }
    const loaderMessages = store.AppStaticConfigStore.loaderConfig?.loaderMessages || []

    if (Date.now() - messageTimestampRef?.current > MESSAGE_DEBOUNCE && loaderMessages.length) {
      const randomIndex = randomNumberGenerator(0, loaderMessages.length - 1)
      setBlockerFairPlayMessage(String(loaderMessages[randomIndex]))
      messageTimestampRef.current = Date.now()
    }

    setIsBlockerVisible(true)
  }, [isBlockerVisible])

  const hide = useRef(() => {
    !!onClose && onClose()
    resetTimeout()

    setIsBlockerVisible(false)

    hideButton()
  }).current

  useEffect(
    () => (): void => {
      resetTimeout()
    },
    []
  )

  useImperativeHandle(ref, () => ({ show, hide, showButton, hideButton }))

  if (!isBlockerVisible || store.UserStore.isHyperKycFlowVisible) {
    return null
  }

  return (
    <View style={[styles.Container, Device.isAndroid && { backgroundColor }]}>
      {Device.isIOS ? <BlurView style={styles.BlurView} blurType={'dark'} blurAmount={10} /> : null}
      <View style={styles.TopViewContainer}>
        <AppLogo pbIcon={'white'} showSubTitle={false} logoStyle={styles.AppLogo} />
      </View>

      <View style={styles.MiddleViewContainer}>
        <ActivityIndicator color={defaultColors.palette.white} size={'large'} />
        {/*<CustomLottieView autoPlay={true} loop={true} speed={1} source={Lotties.LoaderV3Chip} style={styles.LoaderLottie} />*/}
        <CustomFastText style={styles.MessageText}>{blockerMessage}</CustomFastText>
      </View>

      <View style={styles.BottomViewContainer}>
        <View style={styles.FairPlayContainer}>
          <CustomImage style={styles.BulbImage} source={images.image_bulb} />
          <CustomFastText style={styles.FairPlayText} numberOfLines={3}>{blockerFairPlayMessage}</CustomFastText>
        </View>
        <View style={styles.SecuredByParentContainer}>
          <View style={styles.SecuredByContainer}>
            <CustomImage source={images.tick_circle} style={styles.TickIcon} />
            <CustomFastText style={styles.SecuredByText}>{translate('pokerTable.securedBy')}</CustomFastText>
          </View>
          <CustomImage style={styles.FairPlayImage} source={getImage('baazi_fair_play')} contentFit={'contain'} />
        </View>
        <View style={styles.ButtonContainer}>
          {isButtonVisible
            ? (
              <CustomTouchableOpacity style={styles.Button} onPress={onButtonPress}>
                <CustomFastText style={styles.ButtonText}>{buttonText}</CustomFastText>
              </CustomTouchableOpacity>
            )
            : null}
        </View>
      </View>
    </View>
  )
}))
