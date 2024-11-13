import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, StatusBar, View } from 'react-native'

import {
  CustomImage,
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  RangeSlider,
  SliderType,
  SwipeModal
} from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC, Device, EVENT_INITIATIONS, images } from '@utils'
import { translate } from '@translate'
import { colors } from '@theme'
import { GameVariants, SnackbarStatus, ToasterPriority } from '@constants'

import { PokerModalTopupProps } from './poker-modal-topup.props'
import { styles } from './poker-modal-topup.styles'
import { PokerGameUtils } from '../../poker-table-main/utils'
import EditIcon from '../poker-modal-buy-in/assets/edit-icon.svg'
import { TAB_ITEMS } from '../poker-modal-settings/poker-modal-settings'

interface PokerModalTopUpProps {
  overrideTopUp: () => void
  onTopUpPress: (arg) => void
  gameBigBlind: number
  gameSmallBlind: number
  gameId: number
  isPracticeGame?: boolean
  onBuyinPreferencesClick: () => void
}

enum ERROR_CODE {
  SUCCESS = 0,
  INSUFFICIENT_BALANCE = 101,
  MAXIMUM_BALANCE = 102,
  OVERRIDE = 103,
  NO_BALANCE = 104,
  NOT_AVAILABLE = 105
}

interface TopupDataRef {
  minBuyIn: number
  maxBuyIn: number
  isTopUpAllowed: boolean
  sliderContent: string
  override: boolean
  errorCode: ERROR_CODE
}

const SLIDER_OFFSET = Device.isAndroid ? 60 : 16

const PokerModalTopupComponent = forwardRef((props: PokerModalTopUpProps, ref) => {
  const { overrideTopUp, onTopUpPress, gameBigBlind, gameSmallBlind, gameId, isPracticeGame, onBuyinPreferencesClick } = props
  const store = useStores()

  const topUpRef = useRef(null)
  const inputRef = useRef(null)
  const topUpMessageRef = useRef(null)
  const sliderRef = useRef(null)

  const loaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<ActivityIndicator>(null)
  const errorTrueRef = useRef<View>(null)
  const errorFalseRef = useRef<View>(null)
  const addCashButtonRef = useRef<View>(null)
  const overrideTopupRef = useRef<View>(null)
  const emoticonRef = useRef<View>(null)
  const minBuyInText = useRef(null)
  const maxBuyInText = useRef(null)
  const promoBalanceText = useRef(null)
  const promoBalanceTextErrorCase = useRef(null)
  const balanceTextRef = useRef(null)
  const balanceContainerRef = useRef<View>(null)

  const [sliderWidth, setSliderWidth] = useState<number>(0)
  const topUpData = useRef<TopupDataRef>({
    minBuyIn: 0,
    maxBuyIn: 0,
    isTopUpAllowed: false,
    sliderContent: '',
    override: false,
    errorCode: 0
  }).current

  const setPromoBalanceText = useRef((value) => {
    promoBalanceText.current?.setNativeProps({ text: `${value}` })
    promoBalanceTextErrorCase.current?.setNativeProps({ text: `${value}` })
  }).current

  const setBalance = useRef((balance) => {
    if (balance) {
      balanceContainerRef.current && balanceContainerRef.current.setNativeProps({ display: 'flex' })
      balanceTextRef.current?.setNativeProps({ text: `${convertNumberToCommasKLC(balance)}` })
    } else {
      balanceContainerRef.current && balanceContainerRef.current.setNativeProps({ display: 'none' })
    }
  }).current

  const setTopUpInput = useRef((value) => {
    inputRef.current?.setNativeProps({ text: `${value}` })
  }).current

  const setSliderContent = useRef((value) => {
    topUpData.sliderContent = `${value}`
  }).current

  const hide = useRef(() => {
    StatusBar.setHidden(true)
    topUpRef.current?.hide()
    loaderRef.current?.setNativeProps({ animating: false })
    Keyboard.dismiss()
  }).current

  const closeModal = () => {
    hide()
    setTopUpInput(topUpData.maxBuyIn)
    sliderRef.current && sliderRef.current.setValue(topUpData.maxBuyIn)
    setSliderContent(topUpData.maxBuyIn)
  }

  const setIsLoading = useRef((loading) => {
    if (loading) {
      loaderContainerRef.current?.setNativeProps({ display: 'flex' })
      loaderRef.current?.setNativeProps({ animating: true })
      errorFalseRef.current?.setNativeProps({ display: 'none' })
      errorTrueRef.current?.setNativeProps({ display: 'none' })
      addCashButtonRef.current?.setNativeProps({ display: 'none' })
      emoticonRef.current?.setNativeProps({ display: 'none' })
      overrideTopupRef.current?.setNativeProps({ display: 'none' })
    } else {
      loaderContainerRef.current?.setNativeProps({ display: 'none' })
      loaderRef.current?.setNativeProps({ animating: false })

      if (topUpData.isTopUpAllowed) {
        errorFalseRef.current?.setNativeProps({ display: 'flex' })
        errorTrueRef.current?.setNativeProps({ display: 'none' })
        addCashButtonRef.current?.setNativeProps({ display: 'none' })
        emoticonRef.current?.setNativeProps({ display: 'none' })
        overrideTopupRef.current?.setNativeProps({ display: 'none' })
      } else {
        if (topUpData.errorCode === 105) {
          closeModal()
          store.ToasterStore.showSnackbar(
            { status: SnackbarStatus.REQUESTED, error: 'pokerTable.topUpNotSitting' },
            { priority: ToasterPriority.HIGH }
          )
        } else {
          errorTrueRef.current?.setNativeProps({ display: 'flex' })
          errorFalseRef.current?.setNativeProps({ display: 'none' })
          if (topUpData.errorCode === 101) {
            addCashButtonRef.current?.setNativeProps({ display: 'flex' })
            emoticonRef.current?.setNativeProps({ display: 'none' })
            overrideTopupRef.current?.setNativeProps({ display: 'none' })
            topUpMessageRef.current?.setNativeProps({ text: translate('pokerTable.topUpMinBalance') })
          } else if (topUpData.errorCode === 104) {
            addCashButtonRef.current?.setNativeProps({ display: 'flex' })
            emoticonRef.current?.setNativeProps({ display: 'none' })
            overrideTopupRef.current?.setNativeProps({ display: 'none' })
            topUpMessageRef.current?.setNativeProps({ text: translate('pokerTable.topUpInsufficientFunds') })
          } else if (topUpData.errorCode === 102) {
            addCashButtonRef.current?.setNativeProps({ display: 'none' })
            emoticonRef.current?.setNativeProps({ display: 'flex' })
            overrideTopupRef.current?.setNativeProps({ display: 'none' })
            topUpMessageRef.current?.setNativeProps({ text: translate('pokerTable.topUpMaxBuyIn') })
          } else if (topUpData.override) {
            addCashButtonRef.current?.setNativeProps({ display: 'none' })
            emoticonRef.current?.setNativeProps({ display: 'none' })
            overrideTopupRef.current?.setNativeProps({ display: 'flex' })
            topUpMessageRef.current?.setNativeProps({ text: translate('pokerTable.topUpOverride') })
          }
        }
      }
    }
  }).current

  const setTopUpData = useRef(
    (minBuyIn: number, maxBuyIn: number, isTopUpAllowed: boolean, override: boolean, topUpMessage: string, errorCode: number) => {
      minBuyInText.current?.setNativeProps({ text: `${minBuyIn}` })
      maxBuyInText.current?.setNativeProps({ text: `${maxBuyIn}` })

      topUpData.minBuyIn = minBuyIn
      topUpData.maxBuyIn = maxBuyIn
      topUpData.sliderContent = `${maxBuyIn}`
      sliderRef.current && sliderRef.current.setValue(maxBuyIn)
      topUpData.isTopUpAllowed = isTopUpAllowed
      topUpData.override = override
      topUpData.errorCode = errorCode

      topUpMessageRef.current && topUpMessageRef.current.setNativeProps({ text: topUpMessage })
    }
  ).current

  const show = () => {
    topUpRef?.current && topUpRef.current.show()
  }

  useImperativeHandle(ref, () => ({
    show,
    hide,
    setTopUpInput,
    setSliderContent,
    setIsLoading,
    setBalance,
    setTopUpData,
    setPromoBalanceText
  }))

  const validateTopUpAmount = () => {
    if (parseInt(topUpData.sliderContent) < topUpData.minBuyIn) {
      topUpData.sliderContent = String(topUpData.minBuyIn)
    } else if (parseInt(topUpData.sliderContent) > topUpData.maxBuyIn) {
      topUpData.sliderContent = String(topUpData.maxBuyIn)
    }

    inputRef.current && inputRef.current.setNativeProps({ text: `${topUpData.sliderContent}` })
    sliderRef.current && sliderRef.current.setValue(parseInt(topUpData.sliderContent))
  }

  const setSliderValue = (value: number) => {
    setSliderContent(value)
    inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
  }

  const changeText = (value: string | any | ((prevState: string) => string)) => {
    value = value.replace(/[^0-9]/g, '')
    value = value ? parseInt(value) : ''

    if (value !== '') {
      setSliderContent(value)
      sliderRef.current.setValue(value)
    }

    setSliderValue(value)
  }

  const goToAddCash = () => {
    closeModal()
    if (isPracticeGame) {
      store.CashierStore.claimPracticeChips()
    } else {
      PokerGameUtils.handleAddCash(EVENT_INITIATIONS.TOP_UP_MODAL)
    }
  }

  const onTopupMinShortcutPress = useRef(() => {
    setSliderContent(topUpData.minBuyIn)
    sliderRef.current?.setValue(topUpData.minBuyIn)
    inputRef.current?.setNativeProps({ text: `${topUpData.minBuyIn}` })
  }).current

  const onTopupMaxShortcutPress = useRef(() => {
    setSliderContent(topUpData.maxBuyIn)
    sliderRef.current?.setValue(topUpData.maxBuyIn)
    inputRef.current?.setNativeProps({ text: `${topUpData.maxBuyIn}` })
  }).current

  const onBuyInPreferencePress = useRef(() => {
    closeModal()
    onBuyinPreferencesClick()
  }).current

  return (
    <SwipeModal
      tag={'PokerModalTopUp'}
      ref={topUpRef}
      onBackdropPress={closeModal}
      onModalHide={closeModal}
      showHeader={false}
      animationOffset={-500}
      contentContainerStyle={styles.ModalContentContainer}
      containerStyle={styles.SwipeModalWrapper}
      avoidKeyboard={true}
      modalStyle={styles.ModalStyle}
      keyboardVerticalOffset={-100}
      enableSwipe={false}
    >
      <CustomTouchableOpacity
        activeOpacity={1}
        style={styles.Container}
        onPress={() => {
          Keyboard.dismiss()
        }}
      >
        <View style={styles.Header}>
          <CustomText style={styles.Title}>
            {gameSmallBlind}/{gameBigBlind} ({gameId ? GameVariants[gameId].toUpperCase() : ''})
          </CustomText>
        </View>
        <View style={styles.AddCashBalanceContainer} ref={balanceContainerRef}>
          <View style={styles.BalanceContainer}>
            <CustomText style={styles.Balance}>Balance: </CustomText>
            <CustomTextInput
              ref={balanceTextRef}
              style={styles.BalanceValue}
              editable={false}
              pointerEvents={'none'}
              underlineColorAndroid={null}
            />
          </View>
          <View style={styles.AddCashContainer}>
            <CustomTouchableOpacity style={styles.AddCashButton} onPress={goToAddCash}>
              <CustomText style={styles.SmallText}>
                {isPracticeGame ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
              </CustomText>
            </CustomTouchableOpacity>
          </View>
        </View>
        <View ref={errorFalseRef}>
          <View style={styles.ContentContainer}>
            <View style={styles.TopUpContainer}>
              <CustomText style={styles.TopUpText}>Top-up to</CustomText>
              <View style={styles.TopUpInputContainer}>
                <EditIcon style={styles.EditIcon}/>
                <CustomTextInput
                  ref={inputRef}
                  style={styles.TopUpInput}
                  onChangeText={(text) => changeText(text)}
                  onBlur={validateTopUpAmount}
                  keyboardType="number-pad"
                  maxLength={7}
                  returnKeyType={'done'}
                  underlineColorAndroid={null}
                />
              </View>
            </View>
            <View style={styles.SliderContainer}>
              <View style={styles.Slider}>
                <RangeSlider
                  ref={sliderRef}
                  sliderWidth={sliderWidth}
                  step={gameBigBlind || 1}
                  onValueChange={setSliderValue}
                  rangeValue={+topUpData.sliderContent}
                  min={topUpData.minBuyIn}
                  max={topUpData.maxBuyIn}
                  sliderType={SliderType.REANIMATED}
                  thumbWidth={70}
                  thumbHeight={35}
                />
              </View>
              <View style={styles.BuyInLabelContainer}>
                <CustomTouchableOpacity onPress={onTopupMinShortcutPress}>
                  <CustomTextInput
                    ref={minBuyInText}
                    style={styles.BuyInLabel}
                    editable={false}
                    underlineColorAndroid={null}
                    pointerEvents={'none'}
                  />
                </CustomTouchableOpacity>
                <CustomTouchableOpacity onPress={onTopupMaxShortcutPress}>
                  <CustomTextInput
                    ref={maxBuyInText}
                    style={styles.BuyInLabel}
                    editable={false}
                    underlineColorAndroid={null}
                    pointerEvents={'none'}
                  />
                </CustomTouchableOpacity>
              </View>
              <CustomTouchableOpacity onPress={onBuyInPreferencePress} style={styles.WaitingListInfoContainer}>
                <CustomText style={styles.WaitingListInfo}>Configure Top-up Preferences</CustomText>
              </CustomTouchableOpacity>
            </View>

            <View style={styles.TopUpButtonContainer} onLayout={({ nativeEvent }) => setSliderWidth(nativeEvent.layout.width - SLIDER_OFFSET)}>
              <CustomTouchableOpacity
                style={styles.TopUpButton}
                onPress={() => {
                  validateTopUpAmount()
                  onTopUpPress(+topUpData.sliderContent)
                }}
              >
                <CustomText style={styles.TopUpButtonText}>Top-up</CustomText>
              </CustomTouchableOpacity>
              <CustomTextInput ref={promoBalanceText} style={styles.PromoBalanceText} editable={false} underlineColorAndroid={null} />
            </View>
          </View>
        </View>
        <View ref={errorTrueRef} style={styles.TopupErrorMessageContainer}>
          <View style={styles.ContentContainer}>
            <View ref={emoticonRef} style={styles.TopUpButtonsContainer}>
              <CustomImage style={styles.CashEmoji} source={images.image_cash_emoji} />
            </View>
            <CustomTextInput
              ref={topUpMessageRef}
              style={styles.AvailabilityMessage}
              editable={false}
              pointerEvents={'none'}
              multiline={true}
              underlineColorAndroid={null}
            />
          </View>
          <View ref={overrideTopupRef} style={styles.TopUpButtonsContainer}>
            <CustomTouchableOpacity
              style={[styles.TopUpButton, styles.ButtonWidth, styles.TopUpButtonOverride]}
              onPress={overrideTopUp}
            >
              <CustomText style={styles.TopUpButtonText}>Top-up</CustomText>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              style={[styles.TopUpButton, styles.ButtonWidth, styles.CancelButton, styles.TopUpButtonOverride]}
              onPress={() => closeModal()}
            >
              <CustomText style={styles.TopUpButtonText}>Cancel</CustomText>
            </CustomTouchableOpacity>
          </View>
          <View ref={addCashButtonRef} style={styles.TopUpButtonsContainer}>
            <CustomTouchableOpacity style={styles.AddCashErrorButton} onPress={goToAddCash}>
              <CustomText style={styles.TopUpButtonText}>
                {isPracticeGame ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
              </CustomText>
            </CustomTouchableOpacity>
          </View>
          <CustomTextInput
            ref={promoBalanceTextErrorCase}
            style={styles.PromoBalanceText}
            editable={false}
            underlineColorAndroid={null}
          />
        </View>
        <View ref={loaderContainerRef} style={styles.LoaderContainer}>
          <ActivityIndicator ref={loaderRef} color={colors.palette.grey99} size={'large'} />
        </View>
      </CustomTouchableOpacity>
    </SwipeModal>
  )
})

export const PokerModalTopup = forwardRef((props: PokerModalTopupProps, ref) => {
  const store = useStores()

  const { componentsRef } = props

  const [data, setData] = useState({
    gameBigBlind: null,
    gameSmallBlind: null,
    gameId: null,
    isPracticeGame: false
  })

  const topUpModalRef = useRef(null)
  const sliderContent = useRef<string>('0')
  const currGameState = useRef(null)

  const updateModalUI = useCallback((data) => {
    const { isTopUpAllowed, userStake, gameMinBuyIn, gameMaxBuyIn, topUpAvailabilityMessage, override, errorCode } = data
    let _gameMinBuyIn, _gameMaxBuyIn

    if (gameMinBuyIn > gameMaxBuyIn || Math.floor(gameMinBuyIn) === Math.floor(gameMaxBuyIn)) {
      _gameMaxBuyIn = Math.floor(gameMaxBuyIn)
      _gameMinBuyIn = Math.floor(gameMaxBuyIn)
    } else {
      _gameMaxBuyIn = Math.floor(gameMaxBuyIn)
      _gameMinBuyIn = Math.ceil(gameMinBuyIn)
    }

    if (userStake || userStake === 0) {
      topUpModalRef.current.setBalance(userStake)
    }
    topUpModalRef.current.setTopUpData(_gameMinBuyIn, _gameMaxBuyIn, isTopUpAllowed, override, topUpAvailabilityMessage, errorCode)

    if (isTopUpAllowed && _gameMaxBuyIn) {
      sliderContent.current = `${_gameMaxBuyIn}`
      topUpModalRef.current.setTopUpInput(_gameMaxBuyIn)
      topUpModalRef.current.setSliderContent(_gameMaxBuyIn)
    }

    topUpModalRef.current.setIsLoading(false)
  }, [])

  const overrideTopUp = useRef(async () => {
    const table = store.PokerTables.activeTable?.newGameEngine ? store.PokerTables.activeTable : store.PokerTables.activeTable?.c
    const data = await table.getUserTopUpAvailability(currGameState.current.userSeatId, 1)
    if (data?.success) {
      updateModalUI(data)
    }
  }).current

  const onTopUpPress = useRef(async (topUpAmount) => {
    const table = store.PokerTables.activeTable?.newGameEngine ? store.PokerTables.activeTable : store.PokerTables.activeTable?.c
    currGameState.current.setGameState({ isTopUpSuccess: false, isTopUpPending: true })
    await table.topUpUserChips(topUpAmount)
    topUpModalRef.current?.hide()
  }).current

  const show = async (gameState) => {
    const { gameBigBlind, gameSmallBlind, gameId, userSeatId, isPrivateTable, isPracticeGame } = gameState || {}
    if (!isPracticeGame && store.AppStateStore.shouldShowRGModal()) {
      store.AppStateStore.showRGModal(true, undefined, gameSmallBlind, gameBigBlind, gameId)
      return
    }
    StatusBar.setHidden(false)
    topUpModalRef.current.setIsLoading(true)

    topUpModalRef?.current && topUpModalRef.current.show()

    currGameState.current = gameState

    if (isPrivateTable) {
      topUpModalRef.current && topUpModalRef.current.setPromoBalanceText(translate('tourney.promoBalanceNotAllowed'))
    } else {
      topUpModalRef.current && topUpModalRef.current.setPromoBalanceText('')
    }

    const table = store.PokerTables.activeTable?.newGameEngine ? store.PokerTables.activeTable : store.PokerTables.activeTable?.c
    const topUpData = await table.getUserTopUpAvailability(userSeatId, 0)

    if (topUpData?.success) updateModalUI(topUpData)

    setData({
      gameBigBlind,
      gameSmallBlind,
      gameId,
      isPracticeGame: isPracticeGame || !Device.isFull
    })

  }

  const hide = (): void => {
    topUpModalRef.current?.hide()
  }

  const onBuyinPreferencesClick = useRef(() => {
    componentsRef.settings.current?.show(TAB_ITEMS.BUY_IN)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <PokerModalTopupComponent
      ref={topUpModalRef}
      overrideTopUp={overrideTopUp}
      onTopUpPress={onTopUpPress}
      gameBigBlind={data.gameBigBlind}
      gameSmallBlind={data.gameSmallBlind}
      gameId={data.gameId}
      isPracticeGame={data.isPracticeGame}
      onBuyinPreferencesClick={onBuyinPreferencesClick}
    />
  )
})

PokerModalTopup.displayName = 'PokerModalTopup'