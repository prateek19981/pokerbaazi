import React, { JSX, forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import {
  CustomFastText,
  CustomPressable,
  Icon,
  ModalAnimation,
  ModalType,
  RangeSlider,
  SliderType,
  SwipeModal,
  SwipeModalRef,
  CheckBox,
  CustomView
} from '@components'
import { Device, TRACK_EVENTS, convertNumberToCommasKLC, getGameListType, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { Logger } from '@services'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { styles } from './poker-modal-transfer-winnings.styles'
import { RangeSliderReanimatedRef } from 'app/components/range-slider/range-slider.reanimated/range-slider.reanimated'
import { GameVariants } from '@constants'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

export interface PokerModalTransferWinningsRef {
  show: (transferableStack: number) => void
  hide: () => void
}

interface PokerModalTransferWinningsProps {
  componentsRef: SharedComponentsRef
}

type TransferDataRef = {
  roomId?: string | number
  gameBigBlind?: number
  gameTransferLimit?: number
  userBalance?: number
  removeChips?: boolean
} | null

export const PokerModalTransferWinnings = forwardRef((_props: PokerModalTransferWinningsProps, ref) => {
  const store = useStores()

  const [modalData, setModalData] = useState<TransferDataRef>(null)
  const transferWinningsRef = useRef<SwipeModalRef>(null)
  const sliderRef = useRef<RangeSliderReanimatedRef>(null)
  const transferableStackValue = useRef<number>(0)

  const show = useRef((transferableStack: number) => {
    const table = store.PokerTables.activeTable as PokerTableView
    transferableStackValue.current = transferableStack
    if (table?.connected) {
      const gameState = table?.c?.gameState || {}
      const { gameTransferLimit, gameBigBlind, userSeats, userSeatId, removeChips } = gameState
      const user = userSeats.filter((user: { seatId: number }) => userSeatId === user.seatId)
      setModalData({
        gameBigBlind,
        roomId: table.roomId,
        gameTransferLimit: gameTransferLimit * gameBigBlind,
        userBalance: transferableStack > 0 ? transferableStack : user[0]?.stake,
        removeChips: removeChips
      })
    }
  }).current

  const hide = useRef(() => {
    transferWinningsRef.current?.hide()
  }).current

  const onHide = useRef(() => {
    setModalData(null)
  }).current

  const onTransferPress = useCallback((): void => {
    try {
      const table = store.PokerTables.activeTable
      const value = modalData?.removeChips ? null : sliderRef.current?.getValues().value || 0
      table?.c?.offloadUserChipsNew(modalData?.removeChips ?? false, value)
      store.AppStateStore.setChipsOffloadInfoTooltipCount(4)
      transferWinningsRef.current?.hide()
    } catch (e) {
      Logger.error(`Handle Chips offload fn - ${e}`, e)
    }
  }, [modalData?.removeChips])

  const getTextValue = useRef(
    (_isMinValue: boolean, _minValue: number, _maxValue: number, _single: boolean, sliderValue: number): string =>
      `₹${convertNumberToCommasKLC(Math.round(sliderValue * 100) / 100)}`
  ).current

  const onSliderValueChange = useRef((value: number) => {
    const table = store.PokerTables.activeTable as PokerTableView
    const gameState = table.c.gameState
    trackEventCleverTap(
      TRACK_EVENTS.TRANSFER_WINNINGS_RAISE_BAR,
      store.AuthStore,
      {
        big_blind: gameState?.gameBigBlind,
        min_buyin: gameState?.gameMinBuyIn,
        game_type: GameVariants[gameState?.gameId],
        list_type: getGameListType(gameState),
        max_players: gameState?.gameNumberOfSeats,
        eligibility_limit: gameState?.gameTransferLimit,
        raised_amount: value,
        total_amount: transferableStackValue.current,
        current_stack: gameState?.userStake
      },
      true,
      true
    )
  }).current

  const toggleAutoOffload = (): void => {
    try {
      const table = store.PokerTables.activeTable
      table?.c?.offloadUserChipsNew(!modalData?.removeChips, null)

      if (!modalData?.removeChips) {
        sliderRef.current?.setValue(modalData?.gameTransferLimit || 0)
      }

      setModalData((prevModalData) => ({
        ...prevModalData,
        removeChips: !prevModalData?.removeChips
      }))
    } catch (e) {
      Logger.error('PokerModalTransferWinnings::toggleAutoOffload error -', e)
    }
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!modalData) {
    return null
  }

  return (
    <SwipeModal
      isVisible={true}
      tag={'PokerModalTransferWinnings'}
      ref={transferWinningsRef}
      onBackdropPress={hide}
      onModalHide={onHide}
      showHeader={false}
      animationOffset={-300}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContentContainer}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
      springConfig={{ mass: 0.45 }}
    >
      <CustomView style={styles.Container}>
        <CustomView style={styles.Header}>
          <CustomView style={styles.TopUpIcon}>
            <Icon name={'topup'} size={24} color={colors.palette.whiteFF} />
            <Icon name={'topup-down-arrow'} style={styles.TopUpArrow} size={8} color={colors.palette.orange1F} />
          </CustomView>
          <CustomFastText style={styles.HeaderText}>{'Off-load Chips'}</CustomFastText>
        </CustomView>
        <CustomView style={styles.DescriptionBox}>
          <CustomFastText style={styles.DescriptionText}>{'Reset my stack to:'}</CustomFastText>
          <CustomView style={styles.SliderContainer}>
            <RangeSlider
              ref={sliderRef}
              sliderId={'transfer-winnings'}
              step={1}
              rangeValue={modalData.gameTransferLimit}
              onValueChange={onSliderValueChange}
              debounceDelay={1000}
              min={modalData.gameTransferLimit}
              max={modalData.userBalance}
              sliderType={SliderType.REANIMATED}
              thumbWidth={34}
              thumbHeight={22}
              showMaxValue={true}
              maxLabelStyle={styles.MaxLabelStyle}
              getPointerTextValue={getTextValue}
              sliderWidth={Device.screenWidth - 90}
              labelTextStyle={styles.LabelTextStyle}
              currentStack={modalData.userBalance}
              customSliderStyle={[styles.SliderStyles, modalData.removeChips && styles.DisabledSliderStyle]}
              maxThumb={modalData.removeChips ? 'range_slider_thumb_disabled' : 'range_slider_thumb'}
              disabled={modalData.removeChips}
            />
          </CustomView>
          <CheckBox
            checked={modalData.removeChips}
            title={'Auto offload chips above the table threshold'}
            onPress={toggleAutoOffload}
            containerStyle={styles.CheckBoxContainer}
            textStyle={[styles.CheckBoxText, modalData.removeChips ? styles.CheckedText : {}]}
            checkedIcon={<Icon name={'checkbox-checked'} size={18} color={colors.palette.lightblue} />}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={18} color={colors.palette.gre7A7} />}
          />
          <CustomView style={styles.NoteContainer}>
            <CustomFastText style={styles.Note}>{'Note: Your stack will reset before the next hand'}</CustomFastText>
          </CustomView>
        </CustomView>
        <CustomPressable style={styles.ButtonContainer} onPress={onTransferPress} useRn={true}>
          <CustomFastText style={styles.ButtonText}>Off-load</CustomFastText>
        </CustomPressable>
      </CustomView>
    </SwipeModal>
  )
})

PokerModalTransferWinnings.displayName = 'PokerModalTransferWinnings'
