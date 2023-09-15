import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, StatusBar, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import {
  ButtonType,
  CircularProgress,
  CustomImage,
  CustomPressable,
  CustomText,
  CustomTextInput,
  RangeSlider,
  SliderType,
  SwipeModal,
} from '@components'
import {
  AppHaptics,
  convertNumberToCommasKLC,
  Device,
  EVENT_INITIATIONS,
  images,
  TRACK_EVENTS,
  trackCustomEventFB,
  trackCustomEventFirebase,
  trackEventCleverTap,
  PLOTLINE_EVENTS,
  trackPlotlineEvent,
} from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'

import { GameVariants, LOBBY_ID } from '@constants'
import { Logger, Sentry } from '@services'

import { PokerModalBuyInComponentProps, PokerModalBuyInProps } from './poker-modal-buy-in.props'
import { styles } from './poker-modal-buy-in.styles'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { getGameListType } from '../../../../utils/game-list-type'

const items = [
  { name: 'Auto Top-up', isActive: false },
  { name: 'Auto Re-buy', isActive: false },
]

enum BUY_IN_MESSAGE_CODE {
  SOMETHING_WENT_WRONG = 500,
  INSUFFICIENT_BALANCE = 101,
  SEAT_RESERVED,
  TABLE_LIMIT_EXCEEDED,
  INSUFFICIENT_BALANCE_NGE = 5008
}

const PokerModalBuyInComponent = memo(forwardRef((props: PokerModalBuyInComponentProps, ref) => {
  const { resetTimer, unReserveSeat, joinGame, gameBigBlind, gameSmallBlind, gameId, listType, onModalHide, roomId, isPracticeGame } = props
  const navigation = useNavigation()
  const store = useStores()

  const [sliderWidth, setSliderWidth] = useState<number>(0)
  const buyInData = useRef({
    minBuyIn: 0,
    maxBuyIn: 0,
    sliderContent: '0',
    reserveSeatActionMessage: '',
    reserveTimer: 0,
    itemsList: items,
  }).current

  const loaderRef = useRef<View>(null)
  const circularProgressRef = useRef(null)
  const errorTrueRef = useRef<View>(null)
  const errorFalseRef = useRef<View>(null)

  const buyInRef = useRef(null)

  const buyInButtonRef = useRef(null)

  const countDownRef = useRef(null)
  const inputRef = useRef(null)
  const reserveSeatMsgRef = useRef(null)
  const balanceTextRef = useRef(null)
  const balanceTextErrorRef = useRef(null)
  const balanceContainerRef = useRef<View>(null)
  const addCashButtonRef = useRef<View>(null)
  const closeButtonRef = useRef<View>(null)
  const sliderRef = useRef(null)

  const minBuyInText = useRef(null)
  const maxBuyInText = useRef(null)
  const promoBalanceText = useRef(null)
  const promoBalanceTextErrorCase = useRef(null)
  const messageCode = useRef(0)

  const setCountDown = useRef((value) => {
    countDownRef.current?.setNativeProps({ text: `${value}` })
    circularProgressRef.current?.animate((100 * value) / buyInData.reserveTimer, 500)
  }).current

  const setBuyInInput = (value) => {
    inputRef.current?.setNativeProps({ text: `${value}` })
  }

  const setMessageCode = useRef((value) => {
    messageCode.current = value
  }).current

  const setSliderContent = useRef((value) => {
    buyInData.sliderContent = `${value}`
  }).current

  const setReserveTimer = useRef((value) => {
    buyInData.reserveTimer = value
  }).current

  const setReserveSeatMessage = useRef((msg) => {
    buyInData.reserveSeatActionMessage = `${msg}`
    reserveSeatMsgRef.current?.setNativeProps({ text: `${msg}` })
  }).current

  const setIsLoading = useRef((loading) => {
    if (loading) {
      loaderRef.current?.setNativeProps({ animating: true })
      errorFalseRef.current?.setNativeProps({ display: 'none' })
      errorTrueRef.current?.setNativeProps({ display: 'none' })
      addCashButtonRef.current?.setNativeProps({ display: 'none' })
      closeButtonRef.current?.setNativeProps({ display: 'none' })
    } else {
      loaderRef.current?.setNativeProps({ animating: false })
      if (buyInData.reserveTimer) {
        errorFalseRef.current?.setNativeProps({ display: 'flex' })
        errorTrueRef.current?.setNativeProps({ display: 'none' })
        addCashButtonRef.current?.setNativeProps({ display: 'none' })
        closeButtonRef.current?.setNativeProps({ display: 'none' })
      } else {
        errorFalseRef.current?.setNativeProps({ display: 'none' })
        errorTrueRef.current?.setNativeProps({ display: 'flex' })
        if ([BUY_IN_MESSAGE_CODE.INSUFFICIENT_BALANCE, BUY_IN_MESSAGE_CODE.INSUFFICIENT_BALANCE_NGE].includes(messageCode.current)) {
          addCashButtonRef.current?.setNativeProps({ display: 'flex' })
          closeButtonRef.current?.setNativeProps({ display: 'none' })
          reserveSeatMsgRef.current?.setNativeProps({ text: translate('pokerTable.buyInInsufficient') })
        } else if (messageCode.current === BUY_IN_MESSAGE_CODE.SEAT_RESERVED) {
          addCashButtonRef.current?.setNativeProps({ display: 'none' })
          closeButtonRef.current?.setNativeProps({ display: 'flex' })
          reserveSeatMsgRef.current?.setNativeProps({ text: translate('pokerTable.buyInSeatReserved') })
        } else if (messageCode.current === BUY_IN_MESSAGE_CODE.TABLE_LIMIT_EXCEEDED) {
          addCashButtonRef.current?.setNativeProps({ display: 'none' })
          closeButtonRef.current?.setNativeProps({ display: 'flex' })
          reserveSeatMsgRef.current?.setNativeProps({ text: translate('pokerTable.buyInTableLimitExceeded') })
        } else if (messageCode.current === BUY_IN_MESSAGE_CODE.SOMETHING_WENT_WRONG) {
          addCashButtonRef.current?.setNativeProps({ display: 'none' })
          closeButtonRef.current?.setNativeProps({ display: 'flex' })
          reserveSeatMsgRef.current?.setNativeProps({ text: translate('pokerTable.somethingWentWrong') })
        }
      }
    }
  }).current

  const setMinBuyInRef = useRef((value) => {
    minBuyInText.current?.setNativeProps({ text: `${value}` })
  }).current

  const setMaxBuyInRef = useRef((value) => {
    maxBuyInText.current?.setNativeProps({ text: `${value}` })
  }).current

  const setPromoBalanceText = useRef((value) => {
    promoBalanceText.current?.setNativeProps({ text: `${value}` })
    promoBalanceTextErrorCase.current?.setNativeProps({ text: `${value}` })
  }).current

  const setBuyInData = (minBuyIn: number, maxBuyIn: number, initialBuyIn: number) => {
    buyInData.minBuyIn = minBuyIn
    buyInData.maxBuyIn = maxBuyIn
    setSliderContent(initialBuyIn)
    sliderRef.current?.setValue(initialBuyIn)
  }

  const hideBalanceContainer = useRef((hide: boolean) => {
    balanceContainerRef.current?.setNativeProps({ display: hide ? 'none' : 'flex' })
  }).current

  const setBalance = useRef((balance: number) => {
    if (balance) {
      balanceTextRef.current?.setNativeProps({ text: `${convertNumberToCommasKLC(balance)}` })
      balanceTextErrorRef.current?.setNativeProps({ text: `${convertNumberToCommasKLC(balance)}` })
    }
    hideBalanceContainer(!balance)
  }).current

  const validateValue = useRef((value) => {
    if (value > buyInData.maxBuyIn) {
      value = buyInData.maxBuyIn
    } else if (value < buyInData.minBuyIn) {
      value = buyInData.minBuyIn
    }
    return value
  }).current

  const setSliderValue = useRef((value: number) => {
    if (inputRef.current && buyInData.sliderContent) {
      const updatedValue = validateValue(value)
      setSliderContent(updatedValue)
      inputRef.current.setNativeProps({ text: `${updatedValue}` })
    }
  }).current

  const changeText = (value: string | any | ((prevState: string) => string)) => {
    value = value.replace(/\D/g, '')
    value = value ? parseInt(value) : ''
    if (value !== '' && !isNaN(value)) {
      setSliderContent(value)
      sliderRef.current?.setValue(value)
    }

    setBuyInInput(value)
  }

  const validateBuyInAmount = () => {
    if (parseInt(buyInData.sliderContent) < buyInData.minBuyIn) {
      buyInData.sliderContent = String(buyInData.minBuyIn)
    } else if (parseInt(buyInData.sliderContent) > buyInData.maxBuyIn) {
      buyInData.sliderContent = String(buyInData.maxBuyIn)
    }

    setBuyInInput(buyInData.sliderContent)
    sliderRef.current?.setValue(parseInt(buyInData.sliderContent))
  }

  const buyInButtonLoaderToggle = useRef((show: boolean) => {
    buyInButtonRef?.current?.setNativeProps({
      disabled: show,
      opacity: show ? 0.25 : 1,
      style: { backgroundColor: show ? colors.palette.grey71 : colors.palette.green04 }
    })
  }).current

  const closeModal = useRef(async () => {
    loaderRef.current?.setNativeProps({ animating: false })
    buyInButtonLoaderToggle(false)
    onModalHide()
    if (buyInData.reserveTimer) {
      await unReserveSeat()
    }
  }).current

  const show = useRef(() => {
    buyInRef.current?.show()
  }).current

  const hide = useRef(() => {
    buyInRef.current?.hide()
  }).current

  const buyChips = useRef(() => {
    PokerGameUtils.handleAddCash(navigation, store, EVENT_INITIATIONS.BUY_IN_MODAL)
  }).current

  const onPressBuyIn = useRef(async (gameId, listType, gameBigBlind) => {
    buyInButtonLoaderToggle(true)
    validateBuyInAmount()
    trackEventCleverTap(TRACK_EVENTS.BUYIN, store.AuthStore, {
      screenName: store.NavigationState.currentRouteName || "",
      gameType: GameVariants[gameId],
      listType,
      bigBlind: gameBigBlind,
      buyinAmount: buyInData.sliderContent,
      roomId
    })
    trackPlotlineEvent(PLOTLINE_EVENTS.GAME_TABLE_BUY_IN, {
      listType,
      gameType: GameVariants[gameId],
      bigBlind: gameBigBlind
    })

    await joinGame(buyInData.sliderContent, buyInData.itemsList[1].isActive)
  }).current

  const onPressAddCash = useCallback(async (gameId, listType, gameBigBlind) => {
    trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore, {
      clicked_item_text: 'ADD CASH',
      clicked_item_section: 'BuyIn Popup-Insufficient funds available',
      gameType: GameVariants[gameId],
      listType,
      bigBlind: gameBigBlind,
      screenName: store.NavigationState.currentRouteName || "",
    })
    console.log({ isPracticeGame })
    if (isPracticeGame) {
      store.CashierStore.claimPracticeChips()
    } else {
      resetTimer()
      buyChips()
    }
  }, [isPracticeGame])

  const onPressAddCashError = useCallback(async (gameId, listType, gameBigBlind) => {
    hide()
    trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore, {
      clicked_item_text: 'ADD CASH',
      clicked_item_section: 'BuyIn Popup',
      gameType: GameVariants[gameId],
      listType,
      bigBlind: gameBigBlind,
      screenName: store.NavigationState.currentRouteName || "",
    })
    if (isPracticeGame) {
      store.CashierStore.claimPracticeChips()
    } else {
      buyChips()
    }
  }, [isPracticeGame])

  useImperativeHandle(ref, () => ({
    show,
    hide,
    setCountDown,
    setBuyInInput,
    setSliderContent,
    setReserveSeatMessage,
    setIsLoading,
    setMinBuyInRef,
    setMaxBuyInRef,
    setReserveTimer,
    setBuyInData,
    setBalance,
    setMessageCode,
    setPromoBalanceText,
    hideBalanceContainer,
  }))

  return (
      <SwipeModal
        tag={'PokerModalBuyIn'}
        ref={buyInRef}
        onBackdropPress={closeModal}
        onModalHide={closeModal}
        showHeader={false}
        animationOffset={-500}
        containerStyle={styles.ModalContainer}
        modalStyle={styles.Modal}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
      >
        <CustomPressable animated={false} style={styles.Container} onPress={Keyboard.dismiss}>
          <ActivityIndicator
            ref={loaderRef}
            style={styles.LoaderContainer}
            color={colors.palette.grey99}
            size={'large'}
            animating={false}
          />
          <View style={styles.Header}>
            <View style={styles.Bar} />
            <View style={styles.TitleContainer}>
              <CustomImage style={styles.Chips} source={images['image_chips']} />
              <CustomText style={styles.Title}>
                {`${gameSmallBlind}/${gameBigBlind} `}({gameId ? GameVariants[gameId].toUpperCase() : ''})
              </CustomText>
            </View>
          </View>
          <View ref={errorFalseRef}>
            <View style={styles.ContentContainer}>
              <View style={styles.AddCashProgressContainer}>
                <View>
                  <View style={styles.BalanceContainer}>
                    <CustomText style={styles.Balance}>{translate('pokerTable.balance')}: </CustomText>
                    <CustomTextInput
                      ref={balanceTextRef}
                      style={[styles.Balance, styles.FS17]}
                      editable={false}
                      pointerEvents={'none'}
                      underlineColorAndroid={null}
                    />
                  </View>
                  <CustomPressable useRn={true} style={styles.AddCashButton} onPress={() => onPressAddCashError(gameId, listType, gameBigBlind)}>
                    <CustomText style={styles.SmallText}>
                      {isPracticeGame ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                    </CustomText>
                  </CustomPressable>
                </View>
                <View style={styles.H40}>
                  <CircularProgress
                    ref={circularProgressRef}
                    size={20}
                    width={2}
                    value={100}
                    tintColor={colors.palette.yellow42}
                    backgroundColor={colors.palette.black}
                  />
                  <CustomTextInput
                    ref={countDownRef}
                    style={styles.ProgressNumber}
                    textAlignVertical={'center'}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                </View>
              </View>
              <CustomText style={styles.BuyInText}>{translate('pokerTable.buyIn')}</CustomText>
              <CustomTextInput
                ref={inputRef}
                style={styles.BuyInInput}
                onChangeText={(text) => changeText(text)}
                onBlur={validateBuyInAmount}
                keyboardType={'number-pad'}
                maxLength={7}
                returnKeyType={'done'}
                underlineColorAndroid={null}
              />
              <View style={styles.BuyInLabelContainer} onLayout={({ nativeEvent }) => setSliderWidth(nativeEvent.layout.width)}>
                <CustomTextInput ref={minBuyInText} style={styles.BuyInLabel} editable={false} underlineColorAndroid={null} />
                <CustomTextInput ref={maxBuyInText} style={styles.BuyInLabel} editable={false} underlineColorAndroid={null} />
              </View>
              <View style={styles.SliderContainer}>
                <View style={styles.Slider}>
                  {!!sliderWidth && <RangeSlider
                    ref={sliderRef}
                    step={gameBigBlind || 1}
                    sliderWidth={sliderWidth}
                    min={buyInData.minBuyIn}
                    max={buyInData.maxBuyIn}
                    single={true}
                    sliderType={SliderType.REANIMATED}
                    rangeValue={+buyInData.sliderContent}
                    onValueChange={setSliderValue}
                  />}
                </View>
              </View>
              <CustomPressable ref={buyInButtonRef} useRn={true} style={styles.BuyInButton} onPress={() => onPressBuyIn(gameId, listType, gameBigBlind)} buttonType={ButtonType.LARGE}>
                <CustomText style={styles.BuyInButtonText}>{translate('pokerTable.buyIn')}</CustomText>
              </CustomPressable>
              <CustomTextInput
                ref={promoBalanceText}
                style={styles.PromoBalanceText}
                editable={false}
                underlineColorAndroid={null}
              />
            </View>
          </View>
          <View ref={errorTrueRef} style={styles.BuyinErrorMessageContainer}>
            <View style={styles.ErrorBalanceContainer} ref={balanceContainerRef}>
              <CustomText style={styles.Balance}>{translate('pokerTable.balance')}: </CustomText>
              <CustomTextInput
                ref={balanceTextErrorRef}
                style={[styles.Balance, styles.FS17]}
                editable={false}
                pointerEvents={'none'}
                underlineColorAndroid={null}
              />
            </View>
            <CustomTextInput
              ref={reserveSeatMsgRef}
              style={styles.Message}
              editable={false}
              multiline={true}
              underlineColorAndroid={null}
            />
            <View style={styles.ErrorButtonContainer}>
              <View ref={addCashButtonRef}>
                <View style={styles.AddCashButtonContainer}>
                  <CustomPressable useRn={true} style={styles.AddCashErrorButton} onPress={() => onPressAddCash(gameId, listType, gameBigBlind)}>
                    <CustomText style={styles.AddCashButtonText}>
                      {isPracticeGame ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                    </CustomText>
                  </CustomPressable>
                  {Device.isFull && (
                    <CustomTextInput
                      ref={promoBalanceTextErrorCase}
                      style={styles.PromoBalanceText}
                      editable={false}
                      underlineColorAndroid={null}
                    />
                  )}
                </View>
              </View>
              <View ref={closeButtonRef}>
                <CustomPressable useRn={true} style={styles.CloseErrorButton} onPress={hide}>
                  <CustomText style={styles.BuyInButtonText}>{translate('pokerTable.close')}</CustomText>
                </CustomPressable>
              </View>
            </View>
          </View>
        </CustomPressable>
      </SwipeModal>
  )
}),
)

export const PokerModalBuyIn = forwardRef((props: PokerModalBuyInProps, ref) => {
  const { table, sharedComponents } = props

  const store = useStores()
  const buyInModalRef = useRef(null)
  const timer = useRef(null)
  const joinGameInPressed = useRef<boolean>(false)
  const currGameState = useRef(null)

  const [data, setData] = useState({
    gameBigBlind: null,
    gameSmallBlind: null,
    gameId: null,
    reservedSeatId: null,
    listType: null,
    isPracticeGame: null
  })

  const resetTimer = useRef(() => {
    buyInModalRef.current?.setCountDown(0)
    timer.current && clearInterval(timer.current)

    buyInModalRef.current?.hide()
  }).current

  const vibrate = useCallback(() => {
    try {
      if (table.canVibrate && !store.isAppMinimized) {
        AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
      }
    } catch (err) {
      Logger.error('Cannot vibrate: ', err)
    }
  }, [store.isAppMinimized])

  const unReserveSeat = useRef(async () => {
    if (!joinGameInPressed.current) {
      table.unReserveSeat(currGameState.current.reservedSeatId)
      await table.c.reserveSeat(currGameState.current.reservedSeatId, false)
    }
  }).current

  const joinGame = useRef(async (buyIn: number, extraParam) => {
    joinGameInPressed.current = true

    if (buyIn < currGameState.current.gameMinBuyIn) {
      buyIn = currGameState.current.gameMinBuyIn
    } else if (buyIn > currGameState.current.gameMaxBuyIn) {
      buyIn = currGameState.current.gameMaxBuyIn
    }

    const isSuccess = await table.c.joinGame(currGameState.current.reservedSeatId, buyIn, extraParam)
    if (isSuccess) {
      store.PokerTables.setCashGamesRecentlyPlayedFrequency(
        currGameState.current.gameId || 0,
        currGameState.current.gameSmallBlind || 0,
        currGameState.current.gameBigBlind || 0,
        currGameState.current.isCashGame || true,
        currGameState.current.isPracticeGame || false,
        LOBBY_ID.RING_GAME
      )
      let eventName
      if (Device.isFree) {
        eventName = table?.isTourney ? TRACK_EVENTS.FREE_CASH_GAME_SEAT_TAKEN : TRACK_EVENTS.FREE_CASH_GAME_SEAT_TAKEN
      } else {
        eventName = table?.isTourney ? TRACK_EVENTS.TOURNAMENT_SEAT_TAKEN : TRACK_EVENTS.CASH_GAME_SEAT_TAKEN
      }
      trackCustomEventFB(eventName, store.AuthStore, {
        roomId: table?.roomId,
        buyIn,
      })
    }
    resetTimer()
  }).current

  const updateModalUI = useRef((data) => {
    const {
      reserveSeatMessage = '',
      userStake,
      reserveSeatTimer,
      gameMinBuyIn,
      gameMaxBuyIn,
      initialBuyIn,
      messageCode,
    } = data

    let roundedMinBuyIn = Math.ceil(gameMinBuyIn)
    let roundedMaxBuyIn = Math.floor(gameMaxBuyIn)
    let actualInitialBuyIn = initialBuyIn

    if (gameMinBuyIn === gameMaxBuyIn) {
      roundedMinBuyIn = gameMinBuyIn
      roundedMaxBuyIn = gameMaxBuyIn
    }

    if (userStake < gameMaxBuyIn && userStake > gameMinBuyIn) {
      roundedMaxBuyIn = Math.floor(userStake)
    }

    if (actualInitialBuyIn > roundedMaxBuyIn) actualInitialBuyIn = roundedMaxBuyIn

    buyInModalRef.current?.setMessageCode(messageCode)

    if (userStake || userStake === 0) {
      buyInModalRef.current?.setBalance(userStake)
    } else {
      buyInModalRef.current?.hideBalanceContainer(true)
    }

    buyInModalRef.current?.setReserveSeatMessage(reserveSeatMessage || '')

    if (reserveSeatTimer) {
      buyInModalRef.current?.setMinBuyInRef(roundedMinBuyIn)
      buyInModalRef.current?.setMaxBuyInRef(roundedMaxBuyIn)
      buyInModalRef.current?.setBuyInData(roundedMinBuyIn, roundedMaxBuyIn, actualInitialBuyIn)
      buyInModalRef.current?.setSliderContent(actualInitialBuyIn)
      buyInModalRef.current?.setBuyInInput(actualInitialBuyIn)

      let count = reserveSeatTimer
      buyInModalRef.current?.setCountDown(count)

      timer.current = setInterval(() => {
        if (count > 0) {
          buyInModalRef.current?.setCountDown(count--)
        } else {
          resetTimer()
        }
      }, 1000)
    }

    buyInModalRef.current?.setIsLoading(false)
  }).current

  const updateBuyInData = (data) => {
    const { reserveSeatTimer, reserveSeatMessage, reservedSeatId } = data

    /* We need to set reserve timer in both cases to handle the case
    ** where both users click 'take seat' button simultaneously
    */
    buyInModalRef.current?.setReserveTimer(reserveSeatTimer || 0)
    // Getting reserveSeatId as negative in case of Responsible Gaming in NGE
    if ((reserveSeatTimer || reserveSeatMessage) && (reservedSeatId >= 0 || (table?.newGameEngine && reservedSeatId))) {
      vibrate()
      joinGameInPressed.current = false
      updateModalUI(data)
    } else {
      resetTimer()
      buyInModalRef.current?.hide()
    }
  }

  const getInitialBuyIn = (buyInData, buyInPercent) => {
    return Math.floor(buyInData.gameMinBuyIn + (buyInData.gameMaxBuyIn - buyInData.gameMinBuyIn) * (buyInPercent / 100))
  }

  const show = async (
    gameState,
    seatId: number,
    autoOpen = false,
    tableIndex: number,
    messageCode?: BUY_IN_MESSAGE_CODE,
  ) => {
    try {
      if (table.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
        await table.c.reserveSeat(seatId, true)
        const maxBuyIn = gameState.gameMaxBuyIn
        if (gameState.userStake > maxBuyIn) {
          table.c.joinGame(seatId, maxBuyIn, false)
          store.AppStateStore.updateAoFBuyInCount()
          store.PokerTables.setCashGamesRecentlyPlayedFrequency(
            gameState.gameId || 0,
            gameState.gameSmallBlind || 0,
            gameState.gameBigBlind || 0,
            gameState.isCashGame || true,
            gameState.isPracticeGame || false,
            LOBBY_ID.ALL_IN_OR_FOLD
          )
          return
        }
      }
      gameState.setState({ isBuyInOpen: true })
      sharedComponents.tabs.current?.toggleTabTimer(tableIndex, true, 75)
      sharedComponents.tabs.current?.setTabTimer(tableIndex, '!')
      StatusBar.setHidden(false)
      currGameState.current = gameState

      const { gameBigBlind, gameSmallBlind, gameId, isPracticeGame } = gameState
      const listType = getGameListType(gameState)
      setData({ ...data, gameBigBlind, gameSmallBlind, gameId, listType, isPracticeGame })

      buyInModalRef.current?.setIsLoading(true)
      buyInModalRef.current?.show()

      joinGameInPressed.current = false
      buyInModalRef.current?.setReserveSeatMessage('')
      if (gameState.isPrivateTable) {
        buyInModalRef.current?.setPromoBalanceText(translate('tourney.promoBalanceNotAllowed'))
      } else {
        buyInModalRef.current?.setPromoBalanceText('')
      }

      const cashGameBuyInPercent = store.AppStaticConfigStore.cashGameBuyInPercent
      const key = `${gameState.gameId}_${gameState.gameBigBlind}`
      const buyInPercent = cashGameBuyInPercent[key] ?? 100

      if (!autoOpen && seatId >= 0 && table.lobbyId !== LOBBY_ID.ALL_IN_OR_FOLD) {
        const buyInData = await table.c.reserveSeat(seatId, true)
        if (buyInData) {
          buyInData.initialBuyIn = getInitialBuyIn(buyInData, buyInPercent)
          updateBuyInData(buyInData)
        }
      } else {
        gameState.initialBuyIn = getInitialBuyIn(gameState, buyInPercent)
        updateBuyInData({ ...gameState, ...(messageCode && { messageCode }) })
      }
    } catch (e) {
      updateBuyInData({
        reservedSeatId: seatId,
        reserveSeatMessage: 'Something Went Wrong',
        messageCode: BUY_IN_MESSAGE_CODE.SOMETHING_WENT_WRONG,
      })
      Sentry.log(`Poker Modal Buy In Show fn - ${e}`)
    }
  }

  const hide = useRef(() => {
    resetTimer()
    currGameState.current?.setState({ isBuyInOpen: false })

    const tableIndex = store.PokerTables.openTables.findIndex((currTable) => currTable === table)
    if (tableIndex >= 0) {
      sharedComponents.tabs.current?.toggleTabTimer(tableIndex, false, 75)
    }
    StatusBar.setHidden(true)
    Keyboard.dismiss()
    buyInModalRef.current?.hide()
  }).current

  useEffect(() => {
    return () => resetTimer()
  }, [])

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <PokerModalBuyInComponent
      ref={buyInModalRef}
      resetTimer={resetTimer}
      unReserveSeat={unReserveSeat}
      joinGame={joinGame}
      gameBigBlind={data.gameBigBlind}
      gameSmallBlind={data.gameSmallBlind}
      gameId={data.gameId}
      onModalHide={hide}
      listType={data.listType}
      isPracticeGame={data.isPracticeGame}
      roomId={table.roomId}
    />
  )
})
