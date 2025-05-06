import React, { JSX, Ref, forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, StatusBar, View } from 'react-native'

import { CheckBox, CustomFastText, CustomText, CustomTouchableOpacity, Icon, ModalAnimation, ModalType, RangeSlider, SliderType, SwipeModal, SwipeModalRef } from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC, GameState, sfsLoginDetails } from '@services'
import { translate } from '@translate'

import {
  InitialModalData,
  RemoveChipsData,
  PokerModalRemoveChipsProps,
  PokerModalRemoveChipsRef
} from './poker-modal-remove-chips.props'
import { styles } from './poker-modal-remove-chips.styles'
import { Device, getGameListType, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { GameVariants } from '@constants'
import { RangeSliderReanimatedRef } from '../../../../components/range-slider/range-slider.reanimated/range-slider.reanimated'
import { useStores } from '@models'

const Loader = (): JSX.Element => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

export const PokerModalRemoveChips = memo(
  forwardRef((props: PokerModalRemoveChipsProps, ref: Ref<PokerModalRemoveChipsRef>) => {
    const { table } = props

    const store = useStores()

    const removeChipsModalRef = useRef<SwipeModalRef>(null)
    const sliderRef = useRef<RangeSliderReanimatedRef>(null)

    const [modalData, setModalData] = useState<RemoveChipsData>(InitialModalData)
    const [isVisible, setIsVisible] = useState<boolean>(false)

    const removeChipsModalData = useRef<RemoveChipsData | null>(null)
    const isModalOpen = useRef<boolean>(false)

    const putData = useRef(() => {
      if (isModalOpen.current && removeChipsModalData.current) {
        setModalData(removeChipsModalData.current)
      }
    }).current

    const updateData = useRef(() => {
      const gameState = table?.c?.gameState || ({} as GameState)
      const currentUser = gameState?.userSeats?.find((user) => user.username === sfsLoginDetails.username)

      const { gameMinBuyIn, gameBigBlind, gameSmallBlind, gameId, removeChips } = gameState

      removeChipsModalData.current = {
        currentChips: currentUser?.stake,
        gameBigBlind,
        gameSmallBlind,
        gameId,
        gameMinBuyIn,
        removeChips,
        loaded: true
      }
      putData()
    }).current

    const show = useRef(() => {
      const gameState = table?.c?.gameState || ({} as GameState)
      if (!gameState.isAllInFold) {
        return
      }
      // StatusBar.setHidden(false)
      updateData()
      setIsVisible(true)
    }).current

    const hide = useRef(() => {
      // StatusBar.setHidden(true)
      Keyboard.dismiss()
      removeChipsModalRef.current?.hide()
    }).current

    const handleOnPress = useCallback(
      (enableAutoBuyout: boolean, maxChips: number | null) => {
        if (enableAutoBuyout !== modalData.removeChips) {
          setModalData({ ...modalData, removeChips: enableAutoBuyout })
        }

        table?.c?.removeUserChipsNew(enableAutoBuyout, maxChips)
      },
      [modalData]
    )

    useImperativeHandle(ref, () => ({ show, hide }))

    const handleRemoveChips = useCallback(() => {
      // inverted flags are used due to asynchronous property of useState
      handleOnPress(!modalData.removeChips, null)
    }, [modalData])

    const handleSubmit = useCallback(() => {
      if (!modalData.removeChips) {
        const maxChips = sliderRef?.current?.getValues().value ?? 0
        handleOnPress(modalData.removeChips, maxChips)
      }
      hide()
    }, [modalData])

    const onModalHide = useRef(() => {
      setIsVisible(false)
      setModalData(InitialModalData)

      isModalOpen.current = false
      removeChipsModalData.current = null
    }).current

    const onModalShow = useRef(() => {
      isModalOpen.current = true
      putData()
    }).current

    const getTextValue = useRef(
      (_isMinValue: boolean, _minValue: number, _maxValue: number, _single: boolean, sliderValue: number): string =>
        `₹${convertNumberToCommasKLC(Math.round(sliderValue * 100) / 100)}`
    ).current

    const onSliderValueChange = useCallback((value: number) => {
      const gameState = table.c.gameState
      trackEventCleverTap(
        TRACK_EVENTS.REMOVE_CHIPS_RAISE_BAR,
        store.AuthStore,
        {
          big_blind: gameState?.gameBigBlind,
          min_buyin: gameState?.gameMinBuyIn,
          game_type: GameVariants[gameState?.gameId],
          list_type: getGameListType(gameState),
          max_players: gameState?.gameNumberOfSeats,
          eligibility_limit: gameState?.gameTransferLimit,
          raised_amount: value,
          total_amount: removeChipsModalData.current?.currentChips,
          current_stack: gameState?.userStake
        },
        true,
        true
      )
    }, [table])

    const displayText = modalData.removeChips
      ? 'Your chip-stack will be auto-reset to the initial buy-in after every hand'
      : modalData?.currentChips > modalData.gameMinBuyIn
        ? ''
        : 'You cannot offload chips since your current stack is less than the offload limit'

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
        modalStyle={styles.Modal}
        containerStyle={styles.ModalContainer}
        contentContainerStyle={styles.Container}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
        modalType={ModalType.REANIMATED}
        inOutAnimation={ModalAnimation.SLIDE}
      >
        {!modalData.loaded
          ? (
            <Loader />
          )
          : (
            <CustomTouchableOpacity activeOpacity={1} onPress={Keyboard.dismiss}>
              <View style={styles.Header}>
                <View style={styles.TopUpIcon}>
                  <Icon name={'topup'} size={24} color={colors.palette.whiteFF} />
                  <Icon name={'topup-down-arrow'} style={styles.TopUpArrow} size={8} color={colors.palette.orange1F} />
                </View>
                <CustomFastText style={styles.HeaderText}>{'Off-load Chips'}</CustomFastText>
              </View>
              <View style={styles.ContentContainer}>
                <View style={styles.CurrentChipsContainer}>
                  <CustomText style={styles.CurrentChipsText}>
                    {'Current Stack'}:{' '}
                    <CustomText style={styles.CurrentChipsValue}>
                      {translate('common.rupee')}
                      {modalData.currentChips}
                    </CustomText>
                  </CustomText>
                  <CheckBox
                    checked={modalData.removeChips}
                    title={'Auto offload'}
                    onPress={handleRemoveChips}
                    containerStyle={styles.CheckBoxContainer}
                    textStyle={styles.CheckBoxText}
                    checkedIcon={<Icon name={'checkbox-checked'} size={16} color={colors.palette.lightblue} />}
                    uncheckedIcon={<Icon name={'checkbox-unchecked'} size={16} color={colors.palette.gre7A7} />}
                  />
                </View>
                <View style={styles.DisplayTextContainer}>
                  {displayText
                    ? (
                      <CustomText style={styles.DisplayText}>{displayText}</CustomText>
                    )
                    : (
                      <RangeSlider
                        ref={sliderRef}
                        sliderId={'transfer-winnings'}
                        step={1}
                        rangeValue={modalData.gameMinBuyIn}
                        onValueChange={onSliderValueChange}
                        debounceDelay={1000}
                        min={modalData.gameMinBuyIn}
                        max={modalData.currentChips}
                        sliderType={SliderType.REANIMATED}
                        thumbWidth={34}
                        thumbHeight={22}
                        showMaxValue={true}
                        maxLabelStyle={styles.MaxLabelStyle}
                        getPointerTextValue={getTextValue}
                        sliderWidth={Device.screenWidth - 90}
                        labelTextStyle={styles.LabelTextStyle}
                        currentStack={modalData.currentChips}
                        containerStyle={styles.RangeSliderContainer}
                        customSliderStyle={styles.SliderStyles}
                        maxThumb={'range_slider_thumb'}
                      />
                    )}
                </View>
              </View>
              <CustomTouchableOpacity style={styles.MainActionButton} onPress={handleSubmit}>
                <CustomText style={styles.ButtonText}>{translate('pokerSchoolStatic.okay')}</CustomText>
              </CustomTouchableOpacity>
            </CustomTouchableOpacity>
          )}
      </SwipeModal>
    )
  })
)

PokerModalRemoveChips.displayName = 'PokerModalRemoveChips'
