import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { CustomFastText, CustomPressable, Icon, ModalAnimation, ModalType, RangeSlider, SliderType, SwipeModal } from '@components'
import { styles } from './poker-modal-transfer-winnings.styles'
import { View } from 'react-native'
import { useStores } from '@models'
import { Device, convertNumberToCommasKLC } from '@utils'
import { colors } from '@theme'
import { ErrorHandler } from '@services'

interface PokerModalTransferWinningsProps {
    componentsRef: SharedComponentsRef
}

interface TransferDataRef {
    roomId?: number
    gameBigBlind?: number
    gameTransferLimit?: number
    userBalance?: number
}

export const initialTransferData: TransferDataRef = {
  roomId: null,
  gameBigBlind: null,
  gameTransferLimit: null,
  userBalance: 0
}

export const PokerModalTransferWinnings = forwardRef((_props: PokerModalTransferWinningsProps, ref) => {
  const store = useStores()
  const [isVisible, setIsVisible] = useState<boolean>(false)
  const [modalData, setModalData] = useState<TransferDataRef>(initialTransferData)
  const transferWinningsRef = useRef(null)
  const sliderRef = useRef(null)

  const { bottomSheetHeader } = store.AppStaticConfigStore.gameTableConfig.chipsOffloadConfig

  const getData = (stack) => {
    const table = store.PokerTables.activeTable
    if (table?.connected) {
      const gameState = table?.c?.gameState || {}
      const { gameTransferLimit, gameBigBlind, userSeats, userSeatId } = gameState
      const user = userSeats.filter((user) => userSeatId === user.seatId)
      setModalData({ gameBigBlind, roomId: table.roomId, gameTransferLimit: gameTransferLimit * gameBigBlind, userBalance: stack > 0 ? stack : user[0]?.stake })
    }
  }

  const handleSlider = (value) => {
    sliderRef.current.setValue(value)
  }

  const handleTransfer = () => {
    try {
      const table = store.PokerTables.activeTable
      const { value } = sliderRef.current.getValues()
      table?.c?.offloadUserChips(false, value)
      store.AppStateStore.setChipsOffloadInfoTooltipCount(4)
      transferWinningsRef.current?.hide()
    } catch (e) {
      ErrorHandler.log(`Handle Chips offload fn - ${e}`)
    }
  }

  const show = useRef((transferableStack) => {
    setIsVisible(true)
    getData(transferableStack)
  }).current

  const hide = useRef(() => {
    transferWinningsRef.current?.hide()
  }).current

  const onHide = useRef(() => {
    setIsVisible(false)
    setModalData(initialTransferData)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  const getTextValue = (isMinValue: boolean, minValue, maxValue, single, sliderValue) => {
    return `₹${convertNumberToCommasKLC(Math.round(sliderValue * 100) / 100)}`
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
          <View style={styles.Header} >
          <View style={styles.TopUpIcon}>
            <Icon name='topup' size={24} color={colors.palette.whiteFF} />
            <Icon name='topup-down-arrow' style={styles.TopUpArrow} size={8} color={colors.palette.orange1F} />
          </View>
              <CustomFastText style={styles.HeaderText}>{bottomSheetHeader}</CustomFastText>
          </View>
          <View style={styles.DescriptionBox}>
            <View style={styles.SliderContainer}>
                <RangeSlider
                  ref={sliderRef}
                  sliderId={'transfer-winnings'}
                  step={1}
                  onValueChange={handleSlider}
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
            <CustomPressable
                style={styles.ButtonContainer}
                onPress={handleTransfer}
                useRn={true}
            >
                <CustomFastText style={styles.ButtonText}>{bottomSheetHeader}</CustomFastText>
            </CustomPressable>
            </View>
          </View>
        </SwipeModal>
  )
})
