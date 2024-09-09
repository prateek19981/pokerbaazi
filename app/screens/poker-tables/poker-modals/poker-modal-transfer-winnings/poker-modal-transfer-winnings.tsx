import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomPressable, Icon, ModalAnimation, ModalType, RangeSlider, SliderType, SwipeModal, SwipeModalRef } from '@components'
import { Device, convertNumberToCommasKLC } from '@utils'
import { ErrorHandler } from '@services'
import { useStores } from '@models'
import { colors } from '@theme'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { styles } from './poker-modal-transfer-winnings.styles'
import { RangeSliderReanimatedRef } from 'app/components/range-slider/range-slider.reanimated/range-slider.reanimated'

interface PokerModalTransferWinningsProps {
  componentsRef: SharedComponentsRef
}

type TransferDataRef = {
  roomId: string | number
  gameBigBlind: number
  gameTransferLimit: number
  userBalance: number
} | null

export const PokerModalTransferWinnings = forwardRef((_props: PokerModalTransferWinningsProps, ref) => {

  const store = useStores()

  const [modalData, setModalData] = useState<TransferDataRef>(null)
  const transferWinningsRef = useRef<SwipeModalRef>(null)
  const sliderRef = useRef<RangeSliderReanimatedRef>(null)

  const bottomSheetHeader  = store.AppStaticConfigStore.gameTableConfig.chipsOffloadConfig?.bottomSheetHeader || ''

  const show = useRef((transferableStack: number) => {
    const table = store.PokerTables.activeTable
    if (table?.connected) {
      const gameState = table?.c?.gameState || {}
      const { gameTransferLimit, gameBigBlind, userSeats, userSeatId } = gameState
      const user = userSeats.filter((user: { seatId: number }) => userSeatId === user.seatId)
      setModalData({
        gameBigBlind,
        roomId: table.roomId,
        gameTransferLimit: gameTransferLimit * gameBigBlind,
        userBalance: transferableStack > 0 ? transferableStack : user[0]?.stake
      })
    }
  }).current

  const hide = useRef(() => {
    transferWinningsRef.current?.hide()
  }).current

  const onHide = useRef(() => {
    setModalData(null)
  }).current

  const onTransferPress = useRef(() => {
    try {
      const table = store.PokerTables.activeTable
      const value = sliderRef.current?.getValues().value || 0
      table?.c?.offloadUserChips(false, value)
      store.AppStateStore.setChipsOffloadInfoTooltipCount(4)
      transferWinningsRef.current?.hide()
    } catch (e) {
      ErrorHandler.log(`Handle Chips offload fn - ${e}`)
    }
  }).current

  const getTextValue = useRef((_isMinValue: boolean, _minValue: any, _maxValue: any, _single: any, sliderValue: number) => (
    `₹${convertNumberToCommasKLC(Math.round(sliderValue * 100) / 100)}`
  )).current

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
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
      springConfig={{ mass: 0.45 }}
    >
      <View style={styles.Container}>
        <View style={styles.Header}>
          <View style={styles.TopUpIcon}>
            <Icon name="topup" size={24} color={colors.palette.whiteFF} />
            <Icon name="topup-down-arrow" style={styles.TopUpArrow} size={8} color={colors.palette.orange1F} />
          </View>
          <CustomFastText style={styles.HeaderText}>{bottomSheetHeader}</CustomFastText>
        </View>
        <View style={styles.DescriptionBox}>
          <View style={styles.SliderContainer}>
            <RangeSlider
              ref={sliderRef}
              sliderId={'transfer-winnings'}
              step={1}
              rangeValue={(modalData.userBalance - modalData.gameTransferLimit) / 2}
              min={1}
              max={modalData.userBalance - modalData.gameTransferLimit}
              sliderType={SliderType.REANIMATED}
              thumbWidth={70}
              thumbHeight={35}
              showMaxValue={true}
              maxLabelStyle={styles.MaxLabelStyle}
              getPointerTextValue={getTextValue}
              sliderWidth={Device.screenWidth - 80}
              labelTextStyle={styles.LabelStyle}
              currentStack={modalData.userBalance}
              containerStyle={styles.RangeSliderContainer}
            />
          </View>
          <CustomPressable style={styles.ButtonContainer} onPress={onTransferPress} useRn={true}>
            <CustomFastText style={styles.ButtonText}>{bottomSheetHeader}</CustomFastText>
          </CustomPressable>
        </View>
      </View>
    </SwipeModal>
  )
})
