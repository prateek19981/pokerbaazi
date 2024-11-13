import React, { ForwardedRef, forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, StatusBar, TextInput, TextInputProps, View } from 'react-native'
import { useAnimatedProps, useSharedValue } from 'react-native-reanimated'

import { CheckboxButtonGlow, CustomImage, CustomReanimatedTextInput, CustomText, CustomTouchableOpacity, ModalAnimation, ModalType, RangeSlider, SwipeModal } from '@components'
import { images } from '@utils'
import { colors } from '@theme'
import { GameVariants } from '@constants'
import { sfsLoginDetails } from '@services'
import { translate } from '@translate'

import { InitialModalData, InitialSliderData, ModalData, PokerModalRemoveChipsProps, PokerModalRemoveChipsRef, SliderData } from './poker-modal-remove-chips.props'
import { styles } from './poker-modal-remove-chips.styles'

const DisabledOverlay = ({ isEligible = false, autoOffloadEnabled = false }) => {
  if (!autoOffloadEnabled && !isEligible) {
    return null
  }
  const displayText = autoOffloadEnabled
    ? 'Your chip-stack will be auto-reset\nto the initial buy-in after every hand'
    : 'You cannot offload chips since your\ncurrent stack is less than the buy-in amount'
  return (
    <View style={styles.DisabledOverlayContainer}>
      <CustomText style={styles.DisabledOverlayText}>{displayText}</CustomText>
    </View>
  )
}

const Loader = (): React.JSX.Element => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

export const PokerModalRemoveChips = memo(forwardRef((props: PokerModalRemoveChipsProps, ref: ForwardedRef<PokerModalRemoveChipsRef>) => {

  const { table } = props

  const sliderRef = useRef(null)
  const removeChipsModalRef = useRef(null)

  const [modalData, setModalData] = useState<ModalData>(InitialModalData)
  const rangeSliderDataRef = useRef<SliderData>(InitialSliderData).current
  const [isVisible, setIsVisible] = useState<boolean>(false)

  const removeChipsModalData = useRef<ModalData>(null)
  const isModalOpen = useRef(false)

  const inputText = useSharedValue<string>('')
  const amountRef = useRef<TextInput>(null)

  const textAnimatedProps = useAnimatedProps(() => ({ text: inputText.value, defaultValue: String(modalData.userStake) } as TextInputProps))

  const putData = useRef(() => {
    if (isModalOpen.current && removeChipsModalData.current) {
      setModalData(removeChipsModalData.current)
    }
  }).current

  const getRemoveChipsStatus = useCallback(() => modalData.removeChips || modalData.userStake <= rangeSliderDataRef.gameMinBuyIn, [modalData])

  const setInputTextValue = useRef((value) => {
    inputText.value = String(value)
    amountRef?.current?.setNativeProps({ text: `${value}` })
  }).current

  const setSliderContent = useRef((value) => {
    rangeSliderDataRef.sliderContent = `${value}`
  }).current

  const updateData = useRef(() => {
    const gameState = table?.c?.gameState || {} as any
    const currentUser = gameState?.userSeats?.find((user) => user.username === sfsLoginDetails.username)

    const { gameMinBuyIn, gameBigBlind, gameSmallBlind, gameId, removeChips } = gameState
    let extraChips = +(currentUser?.stake - gameMinBuyIn).toFixed(2)
    if (extraChips < 0) {
      extraChips = 0
    }

    setInputTextValue(extraChips)
    setSliderContent(extraChips)

    removeChipsModalData.current = {
      currentChips: currentUser?.stake,
      gameBigBlind,
      gameSmallBlind,
      gameId,
      gameMinBuyIn,
      userStake: extraChips,
      removeChips,
      loaded: true
    }
    putData()
  }).current

  const show = useRef(() => {
    const gameState = table?.c?.gameState || {} as any
    if (!gameState.isAllInFold) {
      return
    }
    StatusBar.setHidden(false)
    updateData()
    setIsVisible(true)
  }).current

  const hide = useRef(() => {
    StatusBar.setHidden(true)
    Keyboard.dismiss()
    removeChipsModalRef.current?.hide()
  }).current

  const handleOnPress = useCallback((enableAutoBuyout: boolean, maxChips: number) => {
    if (enableAutoBuyout !== modalData.removeChips) {
      setModalData({ ...modalData, removeChips: enableAutoBuyout })
    }

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    table?.c?.removeUserChips(enableAutoBuyout, maxChips)
  }, [modalData])

  useImperativeHandle(ref, () => ({ show, hide }))

  const handleRemoveChips = useCallback(() => {
    // inverted flags are used due to asynchronous property of useState
    handleOnPress(!modalData.removeChips, null)
  }, [modalData])

  const changeText = useCallback((value: string | any | ((prevState: string) => string)) => {
    value = value.replace(/[^0-9.-]/g, '')
    let updatedValue = value && !isNaN(value) ? +value : 0
    if (updatedValue >= 0) {
      if (updatedValue > Number(modalData.userStake)) {
        updatedValue = Number(modalData.userStake)
      }
    }
    else {
      updatedValue = Number(rangeSliderDataRef.gameMinBuyIn)
    }

    setInputTextValue(updatedValue)
    setSliderContent(updatedValue)
    sliderRef.current?.setValue(updatedValue)
  }, [modalData])

  const validateRemoveChips = useCallback(() => {
    if (Number(rangeSliderDataRef.sliderContent) < Number(rangeSliderDataRef.gameMinBuyIn)) {
      rangeSliderDataRef.sliderContent = rangeSliderDataRef.gameMinBuyIn
    } else if (Number(rangeSliderDataRef.sliderContent) > Number(modalData.userStake)) {
      rangeSliderDataRef.sliderContent = modalData.userStake
    }

    setInputTextValue(rangeSliderDataRef.sliderContent)
    sliderRef.current?.setValue(rangeSliderDataRef.sliderContent)
  }, [modalData])

  const setSliderValue = useRef((value: number) => {
    if (rangeSliderDataRef.sliderContent) {
      setSliderContent(value)
      inputText.value = String(value)
    }
  }).current

  const handleOkButton = useCallback(() => {
    if (!modalData.removeChips) {
      const maxChips = +rangeSliderDataRef.sliderContent
      handleOnPress(modalData.removeChips, maxChips)
    }
    hide()
  }, [modalData])

  const onModalHide = useRef(() => {
    setIsVisible(false)
    setModalData(InitialModalData)

    rangeSliderDataRef.sliderContent = InitialSliderData.sliderContent
    rangeSliderDataRef.gameMinBuyIn = InitialSliderData.gameMinBuyIn
    isModalOpen.current = false
    removeChipsModalData.current = null
  }).current

  const onModalShow = useRef(() => {
    isModalOpen.current = true
    putData()
  }).current

  if (!isVisible) {
    return null
  }

  return (
    <SwipeModal
      isVisible={true}
      tag={'PokerModalRemoveChips'}
      ref={removeChipsModalRef}
      onBackdropPress={hide}
      onModalHide={onModalHide}
      onModalShow={onModalShow}
      showHeader={false}
      animationOffset={-500}
      containerStyle={styles.ModalContainer}
      contentContainerStyle={styles.Container}
      modalStyle={styles.Modal}
      avoidKeyboard={true}
      keyboardVerticalOffset={-140}
      enableSwipe={false}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
    >
      {!modalData.loaded
        ? <Loader />
        : <CustomTouchableOpacity activeOpacity={1} onPress={Keyboard.dismiss}>
          <View style={styles.Header}>
            <View style={styles.Bar} />
            <View style={styles.TitleContainer}>
              <CustomImage style={styles.Chips} source={images.image_remove_chips} />
              <CustomText style={styles.Title}>Offload Chips - {modalData.gameSmallBlind}/{modalData.gameBigBlind} ({modalData.gameId ? GameVariants[modalData.gameId].toUpperCase() : ''})</CustomText>
            </View>
          </View>
          <View style={styles.ContentContainer}>
            <View style={styles.CurrentChipsContainer}>
              <CustomText style={styles.CurrentChipsText}>{translate('pokerTable.currentChips')}: <CustomText style={styles.CurrentChipsValue}>{translate('common.rupee')}{modalData.currentChips}</CustomText></CustomText>
              <CheckboxButtonGlow
                isChecked={modalData.removeChips}
                title={translate('pokerTable.removeChipsCheckboxLabel')}
                onPress={handleRemoveChips}
                containerStyle={styles.CheckBoxContainer}
                titleStyle={styles.CheckboxLabel}
              />
            </View>
            <View style={styles.Divider} />
            <View style={styles.SliderContainer}>
              <View style={styles.InputBox}>
                <CustomText style={styles.RupeeSymbol}>{translate('common.rupee')}</CustomText>
                <CustomReanimatedTextInput
                  ref={amountRef}
                  animatedProps={textAnimatedProps}
                  underlineColorAndroid={null}
                  style={[
                    styles.RemoveChipsInput,
                    { color: getRemoveChipsStatus() ? colors.palette.greyBDB : colors.palette.orange }
                  ]}
                  onChangeText={changeText}
                  editable={!getRemoveChipsStatus()}
                  onBlur={validateRemoveChips}
                  maxLength={7}
                  defaultValue={String(modalData.userStake)}
                  keyboardType={'number-pad'}
                />
              </View>
              <RangeSlider
                ref={sliderRef}
                horizontal={true}
                type={'value'}
                step={0.01 * (Number(modalData.gameBigBlind) || 1)}
                handleSize={20}
                barWidth={10}
                snapping={true}
                activeColor={colors.palette.black27}
                inActiveColor={getRemoveChipsStatus() ? colors.palette.grey152 : colors.palette.yellow42}
                value={+rangeSliderDataRef.sliderContent}
                onValueChange={setSliderValue}
                debounceDelay={0}
                sliderMin={Number(rangeSliderDataRef.gameMinBuyIn)}
                sliderMax={Number(modalData.userStake)}
                disabled={getRemoveChipsStatus()}
              />
              <View style={styles.BuyInLabelContainer}>
                <CustomText style={styles.BuyInLabel}>0</CustomText>
                <CustomText style={styles.BuyInLabel}>{modalData.userStake}</CustomText>
              </View>
              <DisabledOverlay isEligible={getRemoveChipsStatus()} autoOffloadEnabled={modalData.removeChips} />
            </View>
            <View style={styles.Divider} />
            <CustomTouchableOpacity style={[styles.ActionButton, styles.ButtonOkay]} onPress={handleOkButton}>
              <CustomText style={styles.ButtonText}>{translate('pokerTable.ok')}</CustomText>
            </CustomTouchableOpacity>
          </View>
        </CustomTouchableOpacity>}
    </SwipeModal>
  )
}))

PokerModalRemoveChips.displayName = 'PokerModalRemoveChips'