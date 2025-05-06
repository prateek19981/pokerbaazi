import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useReducer, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, StatusBar, View } from 'react-native'

import {
  ButtonType,
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomPressable,
  CustomShadowedView,
  CustomTextInput,
  CustomTouchableOpacity,
  Icon,
  StateRestrictNudge,
  SwipeModal
} from '@components'
import {
  AppHaptics,
  convertNumberToCommasKLC,
  Device,
  EVENT_INITIATIONS,
  GameLobbyUtils,
  images,
  PLOTLINE_EVENTS,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  trackEventCleverTap,
  trackPlotlineEvent
} from '@utils'
import { COIN_TYPE, GAME_LIST_TYPE, getOFCGameTypeImage, getOFCGameTypeShadow, LOBBY_ID, OFPGameVariants } from '@constants'
import { Logger, OFC_BUY_IN_MESSAGE_CODE } from '@services'
import { getImage, ImageType } from '@assets'
import { translate } from '@translate'
import { useStores } from '@models'
import { colors } from '@theme'

import { styles } from './modal-buy-in-ofc.styles'
import { PokerGameUtils } from '../../../../../screens/poker-tables/poker-table-main/utils'
import { PokerTableViewOFC } from '../../../../../models/poker-tables/poker-table-view-ofc'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { GameState } from '../../../poker-table-main/poker-table-main-state-ofc'

const items = [
  { name: 'Auto Top-up', isActive: false },
  { name: 'Auto Re-buy', isActive: true }
]

const ERROR_MESSAGE_EMOJI = {
  108: {
    imageName: 'fox_calm_greyscale' as ImageType
  },
  124: {
    imageName: 'fox_calm_greyscale' as ImageType
  },
  500: {
    imageName: 'shark_angry_greyscale' as ImageType
  }
}

const TEXT_ACTIONS = {
  COUNTDOWN_TEXT: 'COUNTDOWN_TEXT',
  INPUT_TEXT: 'INPUT_TEXT',
  RESERVE_SEAT_MESSAGE: 'RESERVE_SEAT_MESSAGE',
  BALANCE: 'BALANCE'
}

const DISPLAY_ACTIONS = {
  ERROR_FALSE: 'ERROR_FALSE',
  ERROR_TRUE: 'ERROR_TRUE',
  ADD_CASH_BUTTON: 'ADD_CASH_BUTTON',
  CLOSE_BUTTON: 'CLOSE_BUTTON',
  DISPLAY_NONE: 'DISPLAY_NONE',
  HANDLE_ALL: 'HANDLE_ALL'
}

const modalReducer = (state: any, action: any) => {
  const { type, payload } = action
  switch (type) {
    case TEXT_ACTIONS.COUNTDOWN_TEXT: {
      return {
        ...state,
        countDownText: payload.countDownText
      }
    }
    case TEXT_ACTIONS.INPUT_TEXT: {
      return {
        ...state,
        inputText: payload.inputText
      }
    }
    case TEXT_ACTIONS.RESERVE_SEAT_MESSAGE: {
      return {
        ...state,
        reserveSeatMessage: payload.reserveSeatMessage
      }
    }
    case TEXT_ACTIONS.BALANCE: {
      return {
        ...state,
        balanceText: payload.balanceText,
        balanceTextError: payload.balanceTextError
      }
    }
    default:
      return state
  }
}

const displayReducer = (state: any, action: any) => {
  const { type, payload } = action
  switch (type) {
    case DISPLAY_ACTIONS.ERROR_FALSE:
      return {
        ...state,
        displayBuyIn: payload.displayBuyIn
      }
    case DISPLAY_ACTIONS.ERROR_TRUE:
      return {
        ...state,
        displayErrorMessage: payload.displayErrorMessage
      }
    case DISPLAY_ACTIONS.ADD_CASH_BUTTON:
      return {
        ...state,
        displayAddCashButton: payload.displayAddCashButton
      }
    case DISPLAY_ACTIONS.CLOSE_BUTTON:
      return {
        ...state,
        displayCloseButton: payload.displayCloseButton
      }
    case DISPLAY_ACTIONS.DISPLAY_NONE:
      return {
        ...state,
        displayBuyIn: false,
        displayErrorMessage: false,
        displayAddCashButton: false,
        displayCloseButton: false
      }
    case DISPLAY_ACTIONS.HANDLE_ALL:
      return {
        ...state,
        displayBuyIn: payload.displayBuyIn || false,
        displayErrorMessage: payload.displayErrorMessage || false,
        displayAddCashButton: payload.displayAddCashButton || false,
        displayCloseButton: payload.displayCloseButton || false
      }
    default:
      return state
  }
}

interface IOFCGameTypeHeaderProps {
  fantasyGroupId: number
  pointValue: number
}

export interface ModalBuyInOFCComponentProps {
  resetTimer: () => void
  unReserveSeat: () => Promise<void>
  joinGame: (buyIn: number, extraParam: boolean) => Promise<void>
  gameId: number
  autoReady: boolean
  handleAutoReady: () => void
  onModalHide: () => void
  roomId: number
  pointValue: number
}

export interface ModalBuyInOFCProps {
  table: PokerTableViewOFC
  sharedComponents: SharedComponentsRef
}

export interface ModalBuyInOFCRef {
  show: (gameState: any, seatId: number, autoOpen: boolean, tableIndex: number, buyInModalData?: any, isBurstOut?: boolean) => void
  hide: () => void
}

const OFCGameTypeHeader = memo((props: IOFCGameTypeHeaderProps) =>
  props.pointValue
    ? (
      <CustomShadowedView
        style={[Device.isIOS && styles.OFCGameTypeShadow, Device.isIOS && { shadowColor: getOFCGameTypeShadow(props.fantasyGroupId) }]}
      >
        <CustomImageBackground source={getOFCGameTypeImage(props.fantasyGroupId)} style={styles.OFCGameTypeImage}>
          <CustomImage style={styles.PointsImage} source={images.image_games_chip} />
          <CustomFastText style={styles.PointsValue}>{props.pointValue}</CustomFastText>
        </CustomImageBackground>
      </CustomShadowedView>
    )
    : null
)

const ModalBuyInOFCComponent = memo(
  forwardRef((props: ModalBuyInOFCComponentProps, ref) => {
    const { resetTimer, unReserveSeat, joinGame, gameId, onModalHide, roomId, autoReady, handleAutoReady, pointValue = 1 } = props
    const store = useStores()

    const buyInData = useRef({
      userStake: 0,
      reserveSeatActionMessage: '',
      reserveTimer: 0,
      itemsList: items
    }).current

    const circularProgressRef = useRef<any>(null)
    const buyInRef = useRef<any>(null)
    const messageCode = useRef(0)

    const initialState = {
      countDownText: '',
      inputText: '',
      reserveSeatMessage: '',
      balanceText: '',
      balanceTextError: ''
    }

    const initialDisplayState = {
      displayBuyIn: true,
      displayErrorMessage: true,
      displayAddCashButton: true,
      displayCloseButton: true
    }

    const [buyInModalData, dispatch] = useReducer(modalReducer, initialState)
    const [loading, setLoading] = useState<boolean>(true)
    const [displayState, dispatchDisplayState] = useReducer(displayReducer, initialDisplayState)
    const [hideBuyInButton, setHideBuyInButton] = useState<boolean>(false)
    const [fantasyGroupId, setFantasyGroupId] = useState<number>(1)
    const [coinType, setCoinType] = useState<number>(1)

    const isPracticeGame = coinType === COIN_TYPE.PRACTICE
    const stateRestrictionInfo = !isPracticeGame ? store.AppStateStore.getUserStateRestrictedInfo('TABLE_BUYIN') : {}
    const disableBuyInButton = hideBuyInButton || stateRestrictionInfo?.isRestricted

    const isModalOpen = useRef(false)
    const isReserveRequestComplete = useRef(false)

    const setCountDown = useRef((value: number) => {
      dispatch({ type: TEXT_ACTIONS.COUNTDOWN_TEXT, payload: { countDownText: `${value}` } })
      circularProgressRef.current?.animate((100 * value) / buyInData.reserveTimer, 500)
    }).current

    const setBuyInInput = (value: number) => {
      dispatch({ type: TEXT_ACTIONS.INPUT_TEXT, payload: { inputText: `${value}` } })
    }

    const setMessageCode = useRef((value: number) => {
      messageCode.current = value
    }).current

    const setReserveTimer = useRef((value: number) => {
      buyInData.reserveTimer = value
    }).current

    const setReserveSeatMessage = useRef((msg: string) => {
      buyInData.reserveSeatActionMessage = `${msg}`
      dispatch({ type: TEXT_ACTIONS.RESERVE_SEAT_MESSAGE, payload: { reserveSeatMessage: `${msg}` } })
    }).current

    const setIsLoading = useRef((loading: boolean, reserveSeatMessage: string) => {
      if (loading) {
        setLoading(true)
        dispatchDisplayState({ type: DISPLAY_ACTIONS.DISPLAY_NONE })
      } else {
        if (buyInData.reserveTimer && messageCode.current !== OFC_BUY_IN_MESSAGE_CODE.INSUFFICIENT_BALANCE) {
          dispatchDisplayState({ type: DISPLAY_ACTIONS.HANDLE_ALL, payload: { displayBuyIn: true } })
        } else {
          dispatchDisplayState({ type: DISPLAY_ACTIONS.ERROR_TRUE, payload: { displayErrorMessage: true } })
          dispatchDisplayState({ type: DISPLAY_ACTIONS.ERROR_FALSE, payload: { displayBuyIn: false } })
        }
        if (messageCode.current === OFC_BUY_IN_MESSAGE_CODE.INSUFFICIENT_BALANCE) {
          dispatchDisplayState({ type: DISPLAY_ACTIONS.ADD_CASH_BUTTON, payload: { displayAddCashButton: true } })
          dispatchDisplayState({ type: DISPLAY_ACTIONS.CLOSE_BUTTON, payload: { displayCloseButton: false } })
          dispatch({ type: TEXT_ACTIONS.RESERVE_SEAT_MESSAGE, payload: { reserveSeatMessage: translate('pokerTable.buyInInsufficient') } })
        } else if (messageCode.current) {
          dispatchDisplayState({ type: DISPLAY_ACTIONS.ADD_CASH_BUTTON, payload: { displayAddCashButton: false } })
          dispatchDisplayState({ type: DISPLAY_ACTIONS.CLOSE_BUTTON, payload: { displayCloseButton: true } })
          dispatch({ type: TEXT_ACTIONS.RESERVE_SEAT_MESSAGE, payload: { reserveSeatMessage } })
        }
        setLoading(false)
      }
    }).current

    const setBuyInData = useRef((userStake: number) => {
      buyInData.userStake = userStake
    }).current

    const setBalance = useRef((balance: number) => {
      if (balance || balance === 0) {
        dispatch({
          type: TEXT_ACTIONS.BALANCE,
          payload: { balanceText: `${convertNumberToCommasKLC(balance)}`, balanceTextError: `${convertNumberToCommasKLC(balance)}` }
        })
      }
    }).current

    const buyInButtonLoaderToggle = useRef((hide: boolean) => {
      setHideBuyInButton(hide)
    }).current

    const closeModal = useRef(() => {
      if (isModalOpen.current && isReserveRequestComplete.current) {
        setLoading(false)
        buyInButtonLoaderToggle(false)
        onModalHide()
        isModalOpen.current = false
        isReserveRequestComplete.current = false

        if (buyInData.reserveTimer) unReserveSeat()
      }
    }).current

    const onModalShow = useRef(() => {
      isModalOpen.current = true
    }).current

    const show = useRef(() => {
      buyInRef.current?.show()
    }).current

    const hide = useRef(() => {
      buyInRef.current?.hide()
    }).current

    const setReserveRequestComplete = useRef((value: boolean) => {
      isReserveRequestComplete.current = value
    }).current

    const buyChips = useRef(() => {
      PokerGameUtils.handleAddCash(EVENT_INITIATIONS.BUY_IN_MODAL)
    }).current

    const onPressBuyIn = useCallback(
      async (gameId: number) => {
        buyInButtonLoaderToggle(true)
        trackEventCleverTap(TRACK_EVENTS.BUYIN, store.AuthStore, {
          screenName: store.NavigationState.currentRouteName || '',
          gameType: OFPGameVariants[gameId],
          listType: GAME_LIST_TYPE.OPEN_FACE,
          buyinAmount: buyInModalData.inputText,
          coinType,
          roomId
        })
        trackPlotlineEvent(PLOTLINE_EVENTS.GAME_TABLE_BUY_IN, {
          listType: GAME_LIST_TYPE.OPEN_FACE,
          gameType: OFPGameVariants[gameId],
          coinType
        })

        await joinGame(buyInModalData.inputText, buyInData.itemsList[1].isActive)
        buyInButtonLoaderToggle(false)
      },
      [roomId, buyInModalData, coinType]
    )

    const onPressAddCash = useCallback(
      (gameId: number) => {
        trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore, {
          clicked_item_text: 'ADD CASH',
          clicked_item_section: 'BuyIn Popup-Insufficient funds available',
          gameType: OFPGameVariants[gameId],
          listType: GAME_LIST_TYPE.OPEN_FACE,
          screenName: store.NavigationState.currentRouteName || '',
          coinType
        })
        if (isPracticeGame) {
          store.CashierStore.claimPracticeChips()
        } else {
          buyChips()
        }
        resetTimer()
      },
      [isPracticeGame, coinType]
    )

    const onPressAddCashError = useCallback(
      (gameId: number) => {
        hide()
        trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore, {
          clicked_item_text: 'ADD CASH',
          clicked_item_section: 'BuyIn Popup',
          gameType: OFPGameVariants[gameId],
          listType: GAME_LIST_TYPE.OPEN_FACE,
          screenName: store.NavigationState.currentRouteName || '',
          coinType
        })
        if (isPracticeGame) {
          store.CashierStore.claimPracticeChips()
        } else {
          buyChips()
        }
      },
      [isPracticeGame, coinType]
    )

    useImperativeHandle(ref, () => ({
      show,
      hide,
      setCountDown,
      setBuyInInput,
      setReserveSeatMessage,
      setIsLoading,
      setReserveTimer,
      setBuyInData,
      setBalance,
      setMessageCode,
      setFantasyGroupId,
      setCoinType,
      setReserveRequestComplete
    }))

    return (
      <SwipeModal
        tag={'PokerModalBuyIn'}
        ref={buyInRef}
        onModalHide={closeModal}
        onModalShow={onModalShow}
        showHeader={false}
        animationOffset={-410}
        contentContainerStyle={styles.ModalContentContainer}
        containerStyle={styles.ModalContainer}
        modalStyle={styles.Modal}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
        animationDuration={150}
      >
        <>
          <OFCGameTypeHeader pointValue={pointValue} fantasyGroupId={fantasyGroupId} />
          <CustomTouchableOpacity onPress={closeModal} style={styles.CrossButton}>
            <Icon name={'header-cross'} size={28} color={colors.palette.white} />
          </CustomTouchableOpacity>
          <CustomPressable
            animated={false}
            style={stateRestrictionInfo?.nudgeVisible ? styles.ContainerWithNudge : styles.Container}
            onPress={Keyboard.dismiss}
          >
            {loading
              ? (
                <ActivityIndicator style={styles.LoaderContainer} color={colors.palette.grey99} size={'large'} animating={true} />
              )
              : null}
            {!loading && displayState.displayBuyIn
              ? (
                <View>
                  <View style={styles.ContentContainer}>
                    <View style={styles.AddCashProgressContainer}>
                      <View style={styles.BalanceContainer}>
                        <CustomFastText style={styles.Balance}>
                          {translate('pokerTable.balance')}:{' '}
                          <CustomFastText style={styles.BalanceValue}>{buyInModalData.balanceText}</CustomFastText>
                        </CustomFastText>
                      </View>
                      <CustomTouchableOpacity style={styles.AddCashButton} onPress={() => onPressAddCashError(gameId)}>
                        <CustomFastText style={styles.SmallText}>
                          {isPracticeGame ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                        </CustomFastText>
                      </CustomTouchableOpacity>
                    </View>
                    <CustomTouchableOpacity
                      onPress={handleAutoReady}
                      style={[styles.AutoReadyContainer, autoReady && styles.AutoReadyContainerChecked]}
                    >
                      {autoReady
                        ? (
                          <Icon name={'checkbox-checked'} size={24} color={colors.palette.green11B} />
                        )
                        : (
                          <Icon name={'checkbox-unchecked'} size={24} color={colors.palette.white} />
                        )}
                      <CustomFastText style={styles.AutoReadyText}>{translate('ofc.autoReady')}</CustomFastText>
                    </CustomTouchableOpacity>

                    {stateRestrictionInfo?.nudgeVisible && (
                      <View style={styles.NudgeContainer}>
                        <StateRestrictNudge
                          title={stateRestrictionInfo?.title}
                          subTitle={stateRestrictionInfo?.subTitle}
                          isRestricted={stateRestrictionInfo?.isRestricted}
                          isDark
                          style={styles.StateRestrictNudge}
                        />
                      </View>
                    )}

                    <CustomTouchableOpacity
                      style={[styles.BuyInButton, disableBuyInButton ? styles.HideBuyInButton : styles.ShowBuyInButton]}
                      onPress={() => onPressBuyIn(gameId)}
                      disabled={disableBuyInButton}
                    >
                      <CustomFastText style={styles.BuyInButtonText}>
                        {translate('pokerTable.buyIn')}
                        <CustomFastText style={[styles.BuyInButtonText, styles.BuyInInput]}>{` ₹${buyInModalData.inputText}`}</CustomFastText>
                      </CustomFastText>
                    </CustomTouchableOpacity>
                    {!buyInData.reserveSeatActionMessage && Number(buyInModalData.countDownText)
                      ? (
                        <View style={styles.ProgressNumberContainer}>
                          <CustomFastText style={styles.ProgressNumber}>
                            {buyInModalData.countDownText}s
                            <CustomFastText style={styles.ProgressNumberLabel}>{'  left to buy-in'}</CustomFastText>
                          </CustomFastText>
                        </View>
                      )
                      : null}
                  </View>
                </View>
              )
              : null}
            {!loading && displayState.displayErrorMessage
              ? (
                <View style={styles.BuyinErrorMessageContainer}>
                  <View style={[styles.ErrorBalanceContainer, displayState.displayAddCashButton ? styles.ShowView : styles.HideView]}>
                    <View style={styles.BalanceContainer}>
                      <CustomFastText style={styles.Balance}>
                        {translate('pokerTable.balance')}:{' '}
                        <CustomFastText style={styles.BalanceValue}>{buyInModalData.balanceText}</CustomFastText>
                      </CustomFastText>
                    </View>
                  </View>
                  <CustomImage
                    source={getImage(ERROR_MESSAGE_EMOJI[messageCode.current]?.imageName || 'fox_crying_greyscale')}
                    style={[styles.ErrorEmoji, !displayState.displayAddCashButton ? styles.M35 : null]}
                    contentFit={'contain'}
                  />
                  <CustomTextInput
                    style={styles.Message}
                    editable={false}
                    multiline={true}
                    underlineColorAndroid={colors.palette.transparent}
                    value={buyInModalData.reserveSeatMessage}
                  />
                  <View style={styles.ErrorButtonContainer}>
                    <View style={displayState.displayAddCashButton ? styles.ShowView : styles.HideView}>
                      <View style={styles.AddCashButtonContainer}>
                        <CustomPressable
                          useRn={true}
                          style={styles.AddCashErrorButton}
                          onPress={() => onPressAddCash(gameId)}
                          buttonType={ButtonType.LARGE}
                        >
                          <CustomFastText style={styles.AddCashButtonText}>
                            {isPracticeGame ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                          </CustomFastText>
                        </CustomPressable>
                      </View>
                    </View>
                    <View style={displayState.displayCloseButton ? styles.ShowView : styles.HideView}>
                      <CustomPressable useRn={true} style={styles.CloseErrorButton} onPress={hide} buttonType={ButtonType.LARGE}>
                        <CustomFastText style={styles.AddCashButtonText}>{translate('pokerTable.close')}</CustomFastText>
                      </CustomPressable>
                    </View>
                  </View>
                </View>
              )
              : null}
          </CustomPressable>
        </>
      </SwipeModal>
    )
  })
)

interface BuyInStateInterface {
  gameId: number
  reservedSeatId: number
  autoReady: boolean
  pointValue: number
}

const InitialBuyInState: BuyInStateInterface = {
  gameId: null,
  reservedSeatId: null,
  autoReady: false,
  pointValue: 0
}

export const ModalBuyInOFC = forwardRef((props: ModalBuyInOFCProps, ref: Ref<ModalBuyInOFCRef>) => {
  const { table, sharedComponents } = props

  const store = useStores()
  const buyInModalRef = useRef<any>(null)
  const timer = useRef<any>(null)
  const joinGameInPressed = useRef<boolean>(false)
  const consecutiveBuyIn = useRef(false)
  const modalVisible = useRef(false)
  const currGameState = useRef<any>(null)

  const [buyInState, setBuyInState] = useState<BuyInStateInterface>(InitialBuyInState)
  const buyInStateRef = useRef<BuyInStateInterface>(InitialBuyInState)
  const isBurstOutRef = useRef<boolean>(false)

  const resetTimer = useRef(() => {
    buyInModalRef.current?.setCountDown(0)
    timer.current && clearInterval(timer.current)

    modalVisible.current = false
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
    if (!joinGameInPressed.current && !isBurstOutRef.current) {
      if (consecutiveBuyIn.current) {
        await table.connector.buyInRequest(buyInStateRef.current.reservedSeatId, 0)
      } else {
        table.unReserveSeat(buyInStateRef.current.reservedSeatId)
        await table.connector.reserveSeat(buyInStateRef.current.reservedSeatId, false)
      }
      consecutiveBuyIn.current = false
    }
  }).current

  const joinGame = useRef(async (buyIn: number, extraParam: boolean) => {
    if (buyInStateRef.current) {
      joinGameInPressed.current = true
      let isSuccess: boolean
      if (consecutiveBuyIn.current) {
        const isRebuyAccepted = isBurstOutRef.current ? 1 : 0
        const isBuyInAccepted = isBurstOutRef.current ? 0 : 1
        isSuccess = await table.connector.buyInRequest(buyInStateRef.current.reservedSeatId, isBuyInAccepted, isRebuyAccepted)
      } else {
        isSuccess = await table.connector.joinSeat(buyInStateRef.current.reservedSeatId, buyIn, extraParam)
      }

      if (isSuccess) {
        store.PokerTables.setOFCGamesRecentlyPlayedFrequency(table.fantasyGroupId || 1, table.pointValue || 2, LOBBY_ID.OPEN_FACE)
        table.connector?.autoReady?.(buyInStateRef.current.autoReady, buyInStateRef.current.reservedSeatId)
        resetTimer()
      }
    } else {
      Logger.log(`Poker Modal OFC Buy In joinGame buyInStateRef - ${buyInStateRef.current}`)
    }
  }).current

  const updateModalUI = useCallback((data: ObjectType) => {
    const { reserveSeatMessage = '', userStake, reserveSeatTimer, initialBuyIn, messageCode } = data

    const roundedBuyIn = Math.floor(initialBuyIn)

    buyInModalRef.current?.setMessageCode(messageCode)

    if (userStake || userStake === 0) {
      buyInModalRef.current?.setBalance(userStake)
    }

    if (![OFC_BUY_IN_MESSAGE_CODE.INSUFFICIENT_BALANCE, OFC_BUY_IN_MESSAGE_CODE.SUCCESS].includes(messageCode)) {
      buyInModalRef.current?.setReserveSeatMessage(reserveSeatMessage || '')
    }

    if (reserveSeatTimer) {
      buyInModalRef.current?.setBuyInData(userStake)
      buyInModalRef.current?.setBuyInInput(roundedBuyIn)

      let count = reserveSeatTimer
      buyInModalRef.current?.setCountDown(count)

      timer.current && clearInterval(timer.current)
      timer.current = setInterval(() => {
        if (count > 0) {
          buyInModalRef.current?.setCountDown(count--)
        } else {
          resetTimer()
        }
      }, 1000)
    }
    buyInModalRef.current?.setIsLoading(false, reserveSeatMessage)
  }, [])

  const updateBuyInData = useRef((data: ObjectType) => {
    const { reserveSeatTimer, reserveSeatMessage, reservedSeatId } = data

    /* We need to set reserve timer in both cases to handle the case
     ** where both users click 'take seat' button simultaneously
     */
    buyInModalRef.current?.setReserveTimer(reserveSeatTimer || 0)

    if ((reserveSeatTimer || reserveSeatMessage) && (reservedSeatId >= 0 || reservedSeatId)) {
      vibrate()
      joinGameInPressed.current = false
      updateModalUI(data)
    } else {
      resetTimer()
      modalVisible.current = false
      buyInModalRef.current?.hide()
    }
  }).current

  const updateBuyInStateData = useRef((reservedSeatId: number, gameId: number, pointValue: number, autoReady: boolean) => {
    const newBuyInState: BuyInStateInterface = { reservedSeatId, gameId, pointValue, autoReady }
    setBuyInState(newBuyInState)
    buyInStateRef.current = newBuyInState
  }).current

  const handleAutoReady = useRef(() => {
    updateBuyInStateData(
      buyInStateRef.current?.reservedSeatId,
      buyInStateRef.current?.gameId,
      buyInStateRef.current?.pointValue,
      !buyInStateRef.current?.autoReady
    )
  }).current

  const show = async (
    gameState: GameState,
    seatId: number,
    autoOpen: boolean,
    tableIndex: number,
    buyInModalData: any,
    isBurstOut = false
  ) => {
    if (gameState.coinType !== COIN_TYPE.PRACTICE && store.AppStateStore.shouldShowRGModal()) {
      store.AppStateStore.showRGModal(true, undefined)
      return
    }

    try {
      if (modalVisible.current) return

      consecutiveBuyIn.current = false
      joinGameInPressed.current = false
      modalVisible.current = true

      gameState.setState({ isBuyInOpen: true })
      // sharedComponents.tableTabs?.current?.setTabTimer(tableIndex, '!')
      // StatusBar.setHidden(false)
      currGameState.current = gameState
      const { gameId, pointValue } = gameState

      buyInModalRef.current?.setFantasyGroupId(table.fantasyGroupId)
      buyInModalRef.current?.setCoinType(table.coinType)
      buyInModalRef.current?.setIsLoading(true)
      buyInModalRef.current?.show()
      // TODO: Why is this required?, Remove after testing
      // await delay(200)

      buyInModalRef.current?.setReserveSeatMessage('')
      buyInModalRef.current?.setReserveRequestComplete(false)

      isBurstOutRef.current = isBurstOut

      setTimeout(() => buyInModalRef.current?.setReserveRequestComplete(true), 2000)

      if (isBurstOut) {
        consecutiveBuyIn.current = true
        const buyInData = await table.c.sitoutBuyinRequest(seatId)
        buyInData.initialBuyIn = buyInData.gameMaxBuyIn
        buyInData.reserveSeatMessage = buyInData.errorMsg
        buyInData.messageCode = buyInData.errorCode
        updateBuyInStateData(seatId, gameId, pointValue, buyInData.autoReady)
        updateBuyInData(buyInData)
      } else if (!autoOpen && seatId >= 0) {
        const buyInData = await table.c.reserveSeat(seatId, true)
        if (store.AppStateStore.isRgErrorCode(buyInData.errorCode)) {
          modalVisible.current = false
          GameLobbyUtils.showRGModal({ errorCode: buyInData.errorCode, animate: false })
          setTimeout(() => {
            buyInModalRef.current.hide()
          }, 100)
          return
        }
        buyInData.initialBuyIn = buyInData.gameMaxBuyIn
        buyInData.reserveSeatMessage = buyInData.errorMsg
        buyInData.messageCode = buyInData.errorCode
        updateBuyInStateData(seatId, gameId, pointValue, buyInData.autoReady)
        updateBuyInData(buyInData)
      } else if (autoOpen && buyInModalData) {
        consecutiveBuyIn.current = true
        updateBuyInStateData(seatId, gameId, pointValue, buyInModalData.autoReady)
        updateBuyInData(buyInModalData)
      } else {
        consecutiveBuyIn.current = false
        updateBuyInData({
          reservedSeatId: seatId,
          reserveSeatMessage: 'Something Went Wrong',
          messageCode: OFC_BUY_IN_MESSAGE_CODE.SOMETHING_WENT_WRONG
        })
        Logger.log(`Poker Modal OFC Buy In Show fn ELSE - seatId - ${seatId} - autoOpen - ${autoOpen} - buyInModalData - ${buyInModalData}`)
      }
    } catch (e) {
      consecutiveBuyIn.current = false
      updateBuyInData({
        reservedSeatId: seatId,
        reserveSeatMessage: 'Something Went Wrong',
        messageCode: OFC_BUY_IN_MESSAGE_CODE.SOMETHING_WENT_WRONG
      })
      Logger.error(`Poker Modal OFC Buy In Show fn - ${e}`, e)
    }
    buyInModalRef.current?.setReserveRequestComplete(true)
  }

  const hide = useRef(() => {
    modalVisible.current = false

    resetTimer()
    currGameState.current?.setState({ isBuyInOpen: false })

    const tableIndex = store.PokerTables.openTables.findIndex((currTable: PokerTableViewOFC) => currTable === table)
    if (tableIndex >= 0) {
      sharedComponents.tableTabs.current?.hideTabTimer(tableIndex)
    }
    // StatusBar.setHidden(true)
    Keyboard.dismiss()
    buyInModalRef.current?.hide()
  }).current

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => (): void => resetTimer(), [])

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <ModalBuyInOFCComponent
      ref={buyInModalRef}
      resetTimer={resetTimer}
      unReserveSeat={unReserveSeat}
      joinGame={joinGame}
      handleAutoReady={handleAutoReady}
      gameId={buyInState.gameId}
      pointValue={buyInState.pointValue}
      onModalHide={hide}
      autoReady={buyInState.autoReady}
      roomId={table.roomId}
    />
  )
})
