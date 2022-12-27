import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { colors, Icon } from '@theme'
import { images, randomNumberGenerator } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'

import { AnimationType, CustomImage, CustomPressable, CustomText, CustomTextInput } from '../custom-native-components'

import { ScreenBlockerProps } from './screen-blocker.props'
import { styles } from './screen-blocker.styles'

const MESSAGE_DEBOUNCE = 5000
export const ScreenBlocker = memo(forwardRef((props: ScreenBlockerProps, ref) => {

  const store = useStores()

  const {
    backgroundColor = colors.palette.black60,
    timeout,
    buttonText = 'Close',
    onOpen,
    onClose,
    onTimeout,
    onButtonPress
  } = props

  const blockerContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const blockerMessageRef = useRef(null)
  const blockerFairPlayMessageRef = useRef(null)
  const buttonRef = useRef<any>(null)
  const timeoutRef = useRef<any>(null)
  const messageTimestampRef = useRef(0)

  const showButton = useRef(() => {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    buttonRef.current && buttonRef.current.setNativeProps({ display: 'flex' })
  }).current

  const hideButton = useRef(() => {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    buttonRef.current?.setNativeProps({ display: 'none' })
  }).current

  const show = useRef((message = 'Initializing...') => {

    !!onOpen && onOpen()
    blockerMessageRef.current?.setNativeProps({ text: message })
    blockerContainerRef.current?.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
    loaderRef.current?.setNativeProps({ animating: true })

    if (!timeoutRef.current && timeout && onTimeout) {
      timeoutRef.current = setTimeout(onTimeout, timeout)
    }
    const loaderMessages = store.AppStaticConfigStore.loaderConfig?.loaderMessages || []

    if (Date.now() - messageTimestampRef?.current > MESSAGE_DEBOUNCE && loaderMessages.length) {
      const randomIndex = randomNumberGenerator(0, loaderMessages.length - 1)
      blockerFairPlayMessageRef.current?.setNativeProps({ text: loaderMessages[randomIndex] })
      messageTimestampRef.current = Date.now()
    }

  }).current

  const hide = useRef(() => {

    !!onClose && onClose()
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null

    blockerContainerRef.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
    loaderRef.current?.setNativeProps({ animating: false })
    hideButton()

  }).current

  useEffect(() => {
    return () => {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide, showButton, hideButton }))

  return (
    <View ref={blockerContainerRef} style={[styles.Container, { backgroundColor }]}>

      <View style={styles.RowContainer}>
        <CustomImage style={styles.PokerBaaziImage} source={images['image_pokerbaazi_logo_white']}/>
        <Icon name={'pokerbaazi-icon'} color={colors.palette.white} size={36}/>
      </View>

      <ActivityIndicator ref={loaderRef} color={colors.palette.white} size={'large'} animating={true} />

      <CustomTextInput
        style={styles.MessageText}
        ref={blockerMessageRef}
        defaultValue={translate('pokerTable.initialising')}
        editable={false}
        underlineColorAndroid={null}
      />

      <View style={styles.FairPlayContainer}>
        <CustomImage style={styles.BulbImage} source={images['image_bulb']}/>
        <CustomTextInput
          style={styles.FairPlayText}
          ref={blockerFairPlayMessageRef}
          defaultValue={translate('pokerTable.fairPlayMessage')}
          editable={false}
          underlineColorAndroid={null}
          multiline={true}
        />
      </View>

      <View style={styles.BottomViewContainer}>
        <View style={styles.SecuredByContainer}>
          <CustomImage source={images.tick_circle} style={styles.TickIcon}/>
          <CustomText style={styles.SecuredByText}>{translate('pokerTable.securedBy')}</CustomText>
        </View>
        <CustomImage style={styles.FairPlayImage} source={images.baazi_fair_play} resizeMode={'contain'}/>
        <View style={styles.ButtonContainer}>
          <CustomPressable ref={buttonRef} animationType={AnimationType.OPACITY} style={styles.Button} onPress={onButtonPress}>
            <CustomText style={styles.ButtonText}>{buttonText}</CustomText>
          </CustomPressable>
        </View>
      </View>
    </View>
  )
}))
