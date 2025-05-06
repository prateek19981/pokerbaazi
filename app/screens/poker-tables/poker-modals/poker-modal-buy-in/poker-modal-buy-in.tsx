import React, { FC, JSX, forwardRef, memo, useCallback, useEffect, useImperativeHandle, useReducer, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, StatusBar, View } from 'react-native'

import {
  ButtonType,
  CircularProgress,
  CustomImage,
  CustomPressable,
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  Icon,
  RangeSlider,
  SliderType,
  StateRestrictNudge,
  SwipeModal
} from '@components'
import {
  AppHaptics,
  convertNumberToCommasKLC,
  delay,
  Device,
  EVENT_INITIATIONS,
  GameLobbyUtils,
  PLOTLINE_EVENTS,
  TRACK_EVENTS,
  trackCustomEventFB,
  trackCustomEventFirebase,
  trackEventCleverTap,
  trackPlotlineEvent
} from '@utils'
import { BUY_IN_SETTINGS_OPTIONS, useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'

import { GameVariants, LOBBY_ID } from '@constants'
import { Logger } from '@services'

import {
  PokerModalBuyInComponentProps,
  PokerModalBuyInProps,
  MODAL_STATUS,
  BUY_IN_MESSAGE_CODE,
  ModalState,
  BuyInModalErrorComponentProps,
  BuyInMainButtonComponentProps,
  TEXT_ACTIONS,
  ErrorComponentConfig,
  PokerModalBuyInData,
  ErrorComponentConfigInterface,
  ModalAction
} from './poker-modal-buy-in.props'
import { styles } from './poker-modal-buy-in.styles'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { getGameListType } from '../../../../utils/game'
import { PokerTableType } from '../../../../models/poker-tables'
import { TAB_ITEMS } from '../poker-modal-settings/poker-modal-settings'
import { getImage } from '@assets'

const items = [
  { name: 'Auto Top-up', isActive: false },
  { name: 'Auto Re-buy', isActive: false }
]

const modalReducer = (state: ModalState, action: ModalAction): ModalState => {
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
    case TEXT_ACTIONS.MIN_BUYIN_TEXT: {
      return {
        ...state,
        minBuyInText: payload.minBuyInText
      }
    }
    case TEXT_ACTIONS.MID_BUYIN_TEXT: {
      return {
        ...state,
        midBuyInText: payload.midBuyInText
      }
    }
    case TEXT_ACTIONS.MAX_BUYIN_TEXT: {
      return {
        ...state,
        maxBuyInText: payload.maxBuyInText
      }
    }
    case TEXT_ACTIONS.PROMO_BALANCE: {
      return {
        ...state,
        promoBalanceText: payload.promoBalanceText,
        promoBalanceTextError: payload.promoBalanceTextError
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

const LoaderComponent: FC = () => (
  <ActivityIndicator color={colors.palette.lightblue} size={'large'} animating={true} />
)

const ShortCutBuyInLabel = memo(
  ({ buyInAmount, onPress }: { buyInAmount: number; onPress: (...args) => void }): JSX.Element => (
    <CustomPressable style={styles.BuyInLabel} onPress={onPress}>
      <CustomText style={styles.BuyInLabelText}>{`₹${convertNumberToCommasKLC(buyInAmount, false, true)}`}</CustomText>
    </CustomPressable>
  )
)

const BuyInModalErrorComponent: FC<BuyInModalErrorComponentProps> = (props) => {
  const { modalStatus, balanceText } = props
  if (modalStatus === MODAL_STATUS.BUY_IN_MODAL_SHOW) {
    return null
  }

  const { errorType, errorTitle, errorSubTitle } = ErrorComponentConfig[modalStatus] as ErrorComponentConfigInterface
  let formattedSubTitle: string = errorSubTitle
  if (modalStatus === MODAL_STATUS.INSUFFICIENT_BALANCE) {
    formattedSubTitle = errorSubTitle.replace('__USER_BALANCE__', `₹${convertNumberToCommasKLC(balanceText)}`)
  }

  return (
    <View style={styles.ErrorContainer}>
      <CustomImage source={getImage(errorType)} style={styles.ErrorImage} />
      <CustomText style={styles.ErrorTitle}>{errorTitle}</CustomText>
      <CustomText style={styles.ErrorSubText}>{formattedSubTitle}</CustomText>
    </View>
  )
}

const BuyInMainButtonComponent: FC<BuyInMainButtonComponentProps> = memo((props) => {
  const {
    modalStatus,
    isWaitingModal,
    gameId,
    listType,
    gameBigBlind,
    isPracticeGame,
    hideBuyInButton,
    onPressBuyIn,
    onPressAddCash,
    hide,
    disabled
  } = props
  let onButtonPress: (...args) => void = hide
  let buttonText: string = 'Retry'

  if (modalStatus === MODAL_STATUS.BUY_IN_MODAL_SHOW) {
    buttonText = translate(isWaitingModal ? 'pokerTable.joinWaitlist' : 'pokerTable.buyIn')
    onButtonPress = () => onPressBuyIn(gameId, listType, gameBigBlind)
  } else if (modalStatus === MODAL_STATUS.INSUFFICIENT_BALANCE) {
    buttonText = isPracticeGame ? translate('pokerTable.claimFreeChips') : 'Add Cash'
    onButtonPress = () => onPressAddCash(gameId, listType, gameBigBlind)
  } else if (modalStatus === MODAL_STATUS.SEAT_RESERVED || modalStatus === MODAL_STATUS.SOMETHING_WENT_WRONG) {
    buttonText = 'Retry'
    onButtonPress = hide
  }

  return (
    <CustomPressable
      useRn={true}
      style={[styles.MainButton, hideBuyInButton ? styles.HideBuyInButton : styles.ShowBuyInButton, disabled && styles.MainButtonDisabled]}
      onPress={onButtonPress}
      buttonType={ButtonType.LARGE}
      disabled={disabled}
    >
      <CustomText style={styles.BuyInButtonText}>{buttonText}</CustomText>
    </CustomPressable>
  )
})

const PokerModalBuyInComponent = memo(
  forwardRef((props: PokerModalBuyInComponentProps, ref) => {
    const {
      resetTimer,
      unReserveSeat,
      joinGame,
      gameBigBlind,
      gameSmallBlind,
      gameId,
      listType,
      onModalHide,
      roomId,
      isPracticeGame,
      newGameEngine,
      isDefaultBuyInEnabled,
      isWaitingListModal,
      onJoinWaitList,
      onBuyinPreferencesClick
    } = props
    const store = useStores()
    const [sliderWidth, setSliderWidth] = useState<number>(Device.screenWidth - 70)
    const buyInData = useRef({
      minBuyIn: 0,
      maxBuyIn: 0,
      userStake: 0,
      sliderContent: '0',
      reserveSeatActionMessage: '',
      reserveTimer: 0,
      itemsList: items
    }).current

    const circularProgressRef = useRef<any>(null)
    const buyInRef = useRef<any>(null)
    const sliderRef = useRef<any>(null)
    const messageCode = useRef<number>(0)
    const buyInInputRef = useRef<any>(null)

    const initialState: ModalState = {
      countDownText: '',
      inputText: '',
      reserveSeatMessage: '',
      minBuyInText: '',
      midBuyInText: '',
      maxBuyInText: '',
      promoBalanceText: '',
      promoBalanceTextError: '',
      balanceText: '',
      balanceTextError: ''
    }

    const [buyInModalData, dispatch] = useReducer(modalReducer, initialState)
    const [loading, setLoading] = useState<boolean>(true)
    const [hideBuyInButton, setHideBuyInButton] = useState<boolean>(false)
    const [buyInInputFocused, setBuyInInputFocused] = useState<boolean>(false)
    const [modalStatus, setModalStatus] = useState<MODAL_STATUS>(MODAL_STATUS.BUY_IN_MODAL_SHOW)

    const setCountDown = useRef((value: number): void => {
      dispatch({ type: TEXT_ACTIONS.COUNTDOWN_TEXT, payload: { countDownText: `${value}` } })
      circularProgressRef.current?.animate((100 * value) / buyInData.reserveTimer, 500)
    }).current

    const setBuyInInput = (value: number | string): void => {
      dispatch({ type: TEXT_ACTIONS.INPUT_TEXT, payload: { inputText: `${value}` } })
    }

    const setMessageCode = useRef((value: number): void => {
      messageCode.current = value
    }).current

    const setSliderContent = useRef((value: number): void => {
      buyInData.sliderContent = `${value}`
    }).current

    const setReserveTimer = useRef((value: number): void => {
      buyInData.reserveTimer = value
    }).current

    const setReserveSeatMessage = useRef((msg: string): void => {
      buyInData.reserveSeatActionMessage = `${msg}`
      dispatch({ type: TEXT_ACTIONS.RESERVE_SEAT_MESSAGE, payload: { reserveSeatMessage: `${msg}` } })
    }).current

    const setIsLoading = useCallback((loading: boolean, isWaitingListModal?: boolean): void => {
      if (loading) {
        setLoading(true)
      } else {
        if (
          buyInData.reserveTimer ||
          (isWaitingListModal && newGameEngine && isDefaultBuyInEnabled && buyInData.userStake >= buyInData.minBuyIn)
        ) {
          setModalStatus(MODAL_STATUS.BUY_IN_MODAL_SHOW)
        } else {
          if (
            [BUY_IN_MESSAGE_CODE.INSUFFICIENT_BALANCE, BUY_IN_MESSAGE_CODE.INSUFFICIENT_BALANCE_NGE].includes(messageCode.current) ||
            buyInData.userStake < buyInData.minBuyIn
          ) {
            setModalStatus(MODAL_STATUS.INSUFFICIENT_BALANCE)
          } else if (messageCode.current === BUY_IN_MESSAGE_CODE.SEAT_RESERVED) {
            setModalStatus(MODAL_STATUS.SEAT_RESERVED)
          } else if (messageCode.current === BUY_IN_MESSAGE_CODE.SOMETHING_WENT_WRONG) {
            setModalStatus(MODAL_STATUS.SOMETHING_WENT_WRONG)
          }
        }
        setLoading(false)
      }
    }, [buyInData.reserveTimer, isWaitingListModal, newGameEngine, isDefaultBuyInEnabled, buyInData.userStake, buyInData.minBuyIn, messageCode.current])

    const setMinBuyInRef = useRef((value: number): void => {
      dispatch({ type: TEXT_ACTIONS.MIN_BUYIN_TEXT, payload: { minBuyInText: `${value}` } })
    }).current

    const setMidBuyInRef = useRef((value: number): void => {
      dispatch({ type: TEXT_ACTIONS.MID_BUYIN_TEXT, payload: { midBuyInText: `${value}` } })
    }).current

    const setMaxBuyInRef = useRef((value: number): void => {
      dispatch({ type: TEXT_ACTIONS.MAX_BUYIN_TEXT, payload: { maxBuyInText: `${value}` } })
    }).current

    const setPromoBalanceText = useRef((value: string): void => {
      dispatch({ type: TEXT_ACTIONS.PROMO_BALANCE, payload: { promoBalanceText: `${value}`, promoBalanceTextError: `${value}` } })
    }).current

    const setBuyInData = (minBuyIn: number, maxBuyIn: number, initialBuyIn: number, userStake: number): void => {
      buyInData.minBuyIn = minBuyIn
      buyInData.maxBuyIn = maxBuyIn
      buyInData.userStake = userStake
      setSliderContent(initialBuyIn)
      sliderRef.current?.setValue(initialBuyIn)
    }

    const setBalance = (balance: number): void => {
      dispatch({
        type: TEXT_ACTIONS.BALANCE,
        payload: { balanceText: `${convertNumberToCommasKLC(balance)}`, balanceTextError: `${convertNumberToCommasKLC(balance)}` }
      })
    }

    const validateValue = useRef((value: number): number => {
      if (value > buyInData.maxBuyIn) {
        value = buyInData.maxBuyIn
      } else if (value < buyInData.minBuyIn) {
        value = buyInData.minBuyIn
      }
      return value
    }).current

    const setSliderValue = useRef((value: number): void => {
      if (buyInData.sliderContent) {
        const updatedValue = validateValue(value)
        setSliderContent(updatedValue)
        dispatch({ type: TEXT_ACTIONS.INPUT_TEXT, payload: { inputText: `${updatedValue}` } })
      }
    }).current

    const changeText = (value: string | any | ((prevState: string) => string)): void => {
      value = value.replace(/\D/g, '')
      value = value ? parseInt(value) : ''
      if (value !== '' && !isNaN(value)) {
        setSliderContent(value)
        sliderRef.current?.setValue(value)
      }

      setBuyInInput(value)
    }

    const validateBuyInAmount = (): void => {
      if (parseInt(buyInData.sliderContent) < buyInData.minBuyIn) {
        buyInData.sliderContent = String(buyInData.minBuyIn)
      } else if (parseInt(buyInData.sliderContent) > buyInData.maxBuyIn) {
        buyInData.sliderContent = String(buyInData.maxBuyIn)
      }

      setBuyInInput(buyInData.sliderContent)
      sliderRef.current?.setValue(parseInt(buyInData.sliderContent))
    }

    const handleInputFocus = useRef((): void => {
      setBuyInInputFocused(true)
    }).current

    const handleInputBlur = (): void => {
      setBuyInInputFocused(false)
      validateBuyInAmount()
    }

    const buyInButtonLoaderToggle = useRef((hide: boolean): void => {
      setHideBuyInButton(hide)
    }).current

    const closeModal = useRef(async (): Promise<void> => {
      setLoading(false)
      buyInButtonLoaderToggle(false)
      onModalHide()
      if (buyInData.reserveTimer) {
        await unReserveSeat()
      }
    }).current

    const show = useRef((): void => {
      buyInRef.current?.show()
    }).current

    const hide = useRef((): void => {
      buyInRef.current?.hide()
    }).current

    const buyChips = useRef((): void => {
      PokerGameUtils.handleAddCash(EVENT_INITIATIONS.BUY_IN_MODAL)
    }).current

    const onPressBuyIn = useCallback(
      async (gameId: number, listType: string, gameBigBlind: number): Promise<void> => {
        buyInButtonLoaderToggle(true)
        validateBuyInAmount()
        if (isWaitingListModal && newGameEngine && isDefaultBuyInEnabled) {
          onJoinWaitList(buyInData.sliderContent)
          trackEventCleverTap(TRACK_EVENTS.BUYIN_MODAL_BUTTON_CLICK, store.AuthStore, {
            clicked_item_text: 'Join Waitlist',
            clicked_item_section: 'poker_table',
            gameType: GameVariants[gameId],
            listType,
            bigBlind: gameBigBlind,
            buyin: buyInData.sliderContent,
            table_id: roomId
          })
          return
        }
        trackEventCleverTap(TRACK_EVENTS.BUYIN, store.AuthStore, {
          screenName: store.NavigationState.currentRouteName || '',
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
      },
      [isWaitingListModal, newGameEngine, isDefaultBuyInEnabled, buyInData.sliderContent, roomId, buyInData.itemsList[1].isActive]
    )

    const onPressAddCash = useCallback(
      (gameId: number, listType: string, gameBigBlind: number): void => {
        trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore, {
          clicked_item_text: 'ADD CASH',
          clicked_item_section: 'BuyIn Popup-Insufficient funds available',
          gameType: GameVariants[gameId],
          listType,
          bigBlind: gameBigBlind,
          screenName: store.NavigationState.currentRouteName || ''
        })
        if (isPracticeGame) {
          store.CashierStore.claimPracticeChips()
        } else {
          resetTimer()
          buyChips()
        }
      },
      [isPracticeGame]
    )

    const onPressAddCashError = useCallback(
      (gameId: number, listType: string, gameBigBlind: number): void => {
        hide()
        trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore, {
          clicked_item_text: 'ADD CASH',
          clicked_item_section: 'BuyIn Popup',
          gameType: GameVariants[gameId],
          listType,
          bigBlind: gameBigBlind,
          screenName: store.NavigationState.currentRouteName || ''
        })
        if (isPracticeGame) {
          store.CashierStore.claimPracticeChips()
        } else {
          buyChips()
        }
      },
      [isPracticeGame]
    )

    const onBuyInShortcutPress = useRef((value: number): void => {
      setSliderContent(value)
      sliderRef.current?.setValue(value)
      setBuyInInput(value)
    }).current

    const onBuyInPreferencePress = useRef((): void => {
      closeModal()
      onBuyinPreferencesClick()
    }).current

    const shortCutBuyInAmounts = [
      { buyInAmount: buyInModalData.minBuyInText, isVisible: true },
      { buyInAmount: buyInModalData.midBuyInText, isVisible: Number(buyInModalData.midBuyInText) > 0 },
      { buyInAmount: buyInModalData.maxBuyInText, isVisible: true }
    ]

    useImperativeHandle(ref, () => ({
      show,
      hide,
      setCountDown,
      setBuyInInput,
      setSliderContent,
      setReserveSeatMessage,
      setIsLoading,
      setMinBuyInRef,
      setMidBuyInRef,
      setMaxBuyInRef,
      setReserveTimer,
      setBuyInData,
      setBalance,
      setMessageCode,
      setPromoBalanceText
    }))

    const isWaitingModal = newGameEngine && isDefaultBuyInEnabled && isWaitingListModal

    const stateRestrictionInfo =  !isPracticeGame ? store.AppStateStore.getUserStateRestrictedInfo('TABLE_BUYIN') : {}

    return (
      <SwipeModal
        tag={'PokerModalBuyIn'}
        ref={buyInRef}
        onBackdropPress={closeModal}
        onModalHide={closeModal}
        showHeader={false}
        animationOffset={-500}
        modalStyle={styles.Modal}
        containerStyle={styles.ModalContainer}
        contentContainerStyle={styles.ModalContentContainer}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
        animationInDuration={300}
        animationOutDuration={100}
      >
        <CustomPressable style={[styles.Container, stateRestrictionInfo?.nudgeVisible && styles.ContainerRestricted]} animated={false} onPress={Keyboard.dismiss}>
          {loading
            ? (
              <LoaderComponent />
            )
            : <View style={styles.ModalInfoContainer}>
              <View style={styles.Header}>
                <CustomText style={styles.Title}>
                  {`${gameSmallBlind}/${gameBigBlind} `}({gameId ? GameVariants[gameId].toUpperCase() : ''})
                </CustomText>
                {!isWaitingModal && modalStatus === MODAL_STATUS.BUY_IN_MODAL_SHOW
                  ? (
                    <View>
                      <CircularProgress
                        ref={circularProgressRef}
                        size={14}
                        width={1.5}
                        value={100}
                        tintColor={colors.palette.yellow42}
                        backgroundColor={colors.palette.black}
                      />
                      <CustomTextInput
                        style={styles.ProgressNumber}
                        textAlignVertical={'center'}
                        editable={false}
                        underlineColorAndroid={colors.palette.transparent}
                        value={buyInModalData.countDownText}
                      />
                    </View>
                  )
                  : null}
              </View>
              <View style={styles.BuyinParentAndButtonContainer}>
                {modalStatus === MODAL_STATUS.BUY_IN_MODAL_SHOW
                  ? (
                    <View style={styles.ContentContainer}>
                      <View style={styles.AddCashAndBuyInContainer}>
                        <View style={styles.AddCashContainer}>
                          <View style={styles.BalanceContainer}>
                            <CustomText style={styles.Balance}>
                              {translate('pokerTable.balance')}:{' '}
                              <CustomText style={styles.BalanceValue}>{convertNumberToCommasKLC(buyInModalData.balanceText)}</CustomText>
                            </CustomText>
                          </View>
                          <CustomPressable
                            useRn={true}
                            style={styles.AddCashButton}
                            onPress={() => onPressAddCashError(gameId, listType, gameBigBlind)}
                          >
                            <CustomText style={styles.SmallText}>
                              {isPracticeGame ? translate('pokerTable.claimFreeChips') : 'Add Cash'}
                            </CustomText>
                          </CustomPressable>
                        </View>
                        <View style={styles.BuyInContainer}>
                          <View style={styles.BuyInTextAndInputContainer}>
                            <CustomText style={styles.BuyInText}>Buy In Amount:</CustomText>
                            <View style={[styles.BuyInInputContainer, buyInInputFocused ? styles.BuyInInputContainerFocused : {}]}>
                              <CustomTextInput
                                ref={buyInInputRef}
                                style={[styles.BuyInInput, styles.BuyInInputText]}
                                onChangeText={(text) => changeText(text)}
                                onFocus={handleInputFocus}
                                onBlur={handleInputBlur}
                                keyboardType={'number-pad'}
                                clearButtonMode={'never'}
                                selectTextOnFocus={true}
                                maxLength={7}
                                returnKeyType={'done'}
                                underlineColorAndroid={colors.palette.transparent}
                                value={translate('common.rupee') + buyInModalData.inputText}
                              />
                              {!buyInInputFocused
                                ? (
                                  <CustomPressable onPress={() => buyInInputRef.current?.focus()}>
                                    <CustomImage source={getImage('edit_pen_icon')} style={styles.EditIcon} />
                                  </CustomPressable>
                                )
                                : null}
                            </View>
                          </View>
                          <RangeSlider
                            ref={sliderRef}
                            step={gameBigBlind || 1}
                            sliderWidth={sliderWidth}
                            min={buyInData.minBuyIn}
                            max={buyInData.maxBuyIn}
                            single={true}
                            sliderType={SliderType.REANIMATED}
                            rangeValue={+buyInData.sliderContent}
                            onValueChange={setSliderValue}
                            maxThumb={'range_slider_thumb'}
                            thumbWidth={34}
                            thumbHeight={22}
                            customSliderStyle={styles.SliderContainerStyle}
                          />
                          <View
                            style={styles.ShortCutBuyInContainer}
                            onLayout={({ nativeEvent }) => setSliderWidth(nativeEvent.layout.width - 30)}
                          >
                            {shortCutBuyInAmounts.map((item, index) =>
                              item.isVisible
                                ? (
                                  <ShortCutBuyInLabel
                                    key={index}
                                    buyInAmount={+item?.buyInAmount}
                                    onPress={() => onBuyInShortcutPress(+item?.buyInAmount)}
                                  />
                                )
                                : null
                            )}
                          </View>
                        </View>
                      </View>
                      <CustomTouchableOpacity onPress={onBuyInPreferencePress} style={styles.WaitingListInfoContainer}>
                        <CustomText style={styles.WaitingListInfo}>Configure Buy-in Preferences</CustomText>
                        <Icon name="ios-arrow-forward" color={colors.palette.grayBD} />
                      </CustomTouchableOpacity>
                    </View>
                  )
                  : (
                    <BuyInModalErrorComponent modalStatus={modalStatus} balanceText={buyInModalData.balanceText} />
                  )}
                {stateRestrictionInfo?.nudgeVisible && (
                  <StateRestrictNudge
                    title={stateRestrictionInfo?.title}
                    subTitle={stateRestrictionInfo?.subTitle}
                    isRestricted={stateRestrictionInfo?.isRestricted}
                    isDark
                    style={styles.StateRestrictNudge}
                  />
                )}
                <BuyInMainButtonComponent
                  modalStatus={modalStatus}
                  isWaitingModal={!!isWaitingModal}
                  gameId={gameId}
                  listType={listType}
                  gameBigBlind={gameBigBlind}
                  isPracticeGame={isPracticeGame}
                  hideBuyInButton={hideBuyInButton}
                  onPressBuyIn={onPressBuyIn}
                  onPressAddCash={onPressAddCash}
                  hide={hide}
                  disabled={stateRestrictionInfo?.isRestricted}
                />
              </View>
              {buyInModalData.promoBalanceText && (
                <CustomTextInput
                  style={styles.PromoBalanceText}
                  editable={false}
                  underlineColorAndroid={colors.palette.transparent}
                  value={buyInModalData.promoBalanceText}
                />
              )}
            </View>}
        </CustomPressable>
      </SwipeModal>
    )
  })
)

export const PokerModalBuyIn = forwardRef((props: PokerModalBuyInProps, ref) => {
  const { table, sharedComponents } = props

  const store = useStores()
  const buyInModalRef = useRef<any>(null)
  const timer = useRef<any>(null)
  const joinGameInPressed = useRef<boolean>(false)
  const currGameState = useRef<any>(null)

  const isDefaultBuyInEnabled = store.AppStaticConfigStore.gameSettingsConfig?.defaultBuyinEnabled

  const [data, setData] = useState<PokerModalBuyInData>({
    gameBigBlind: null,
    gameSmallBlind: null,
    gameId: null,
    reservedSeatId: null,
    listType: null,
    isPracticeGame: null,
    isWaitingListModal: false,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onJoinWaitList: (...args) => {}
  })

  const resetTimer = useRef((): void => {
    buyInModalRef.current?.setCountDown(0)
    timer.current && clearInterval(timer.current)

    buyInModalRef.current?.hide()
  }).current

  const vibrate = useCallback((): void => {
    try {
      if (table.canVibrate && !store.isAppMinimized) {
        AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
      }
    } catch (err) {
      Logger.error('Cannot vibrate: ', err)
    }
  }, [store.isAppMinimized])

  const unReserveSeat = useRef(async (): Promise<void> => {
    if (!joinGameInPressed.current) {
      table.unReserveSeat(currGameState.current?.reservedSeatId)
      await table.c?.reserveSeat(currGameState.current?.reservedSeatId, false)
    }
  }).current

  const joinGame = useRef(async (buyIn: number, extraParam): Promise<void> => {
    joinGameInPressed.current = true

    if (buyIn < currGameState.current?.gameMinBuyIn) {
      buyIn = currGameState.current?.gameMinBuyIn
    } else if (buyIn > currGameState.current?.gameMaxBuyIn) {
      buyIn = currGameState.current?.gameMaxBuyIn
    }

    const isSuccess = await table.c?.joinGame(currGameState.current.reservedSeatId, buyIn, extraParam)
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
        buyIn
      })
    }
    resetTimer()
  }).current

  const updateModalUI = useCallback(
    (data, isWaitingListModal?: boolean): void => {
      const { reserveSeatMessage = '', userStake, reserveSeatTimer, gameMinBuyIn, gameMaxBuyIn, initialBuyIn, messageCode } = data

      let roundedMinBuyIn = Math.ceil(gameMinBuyIn)
      let roundedMidBuyIn = 0
      let roundedMaxBuyIn = Math.floor(gameMaxBuyIn)
      let roundedBuyIn = Math.floor(initialBuyIn)

      if (gameMinBuyIn === gameMaxBuyIn) {
        roundedMinBuyIn = Math.ceil(gameMinBuyIn)
        roundedMaxBuyIn = Math.ceil(gameMaxBuyIn)
      }

      if (userStake < gameMaxBuyIn && userStake > gameMinBuyIn) {
        roundedMaxBuyIn = Math.floor(userStake)
        if (roundedBuyIn > userStake) roundedBuyIn = Math.floor(userStake)
      }

      if (roundedMaxBuyIn / 2 > roundedMinBuyIn) {
        roundedMidBuyIn = Math.round(roundedMaxBuyIn / 2)
      }

      const tableBuyInSettings = store.PokerTables.pokerTableSettings.tableBuyInSettings
      if (tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN] && table.newGameEngine && isDefaultBuyInEnabled)
        roundedBuyIn = Math.floor((tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT] ?? 0 / 100) * gameMaxBuyIn)
      if (roundedBuyIn < roundedMinBuyIn) roundedBuyIn = roundedMinBuyIn
      if (roundedBuyIn > roundedMaxBuyIn) roundedBuyIn = roundedMaxBuyIn

      buyInModalRef.current?.setMessageCode(messageCode)

      if (userStake || userStake === 0) {
        buyInModalRef.current?.setBalance(userStake)
      }

      buyInModalRef.current?.setReserveSeatMessage(reserveSeatMessage || '')

      if (reserveSeatTimer || (isWaitingListModal && table.newGameEngine && isDefaultBuyInEnabled)) {
        buyInModalRef.current?.setMinBuyInRef(roundedMinBuyIn)
        buyInModalRef.current?.setMidBuyInRef(roundedMidBuyIn)
        buyInModalRef.current?.setMaxBuyInRef(roundedMaxBuyIn)
        buyInModalRef.current?.setBuyInData(roundedMinBuyIn, roundedMaxBuyIn, roundedBuyIn, userStake)
        buyInModalRef.current?.setSliderContent(roundedBuyIn)
        buyInModalRef.current?.setBuyInInput(roundedBuyIn)

        let count = isWaitingListModal && table.newGameEngine && isDefaultBuyInEnabled ? 60 : reserveSeatTimer
        buyInModalRef.current?.setCountDown(count)

        timer.current = setInterval(() => {
          if (count > 0) {
            buyInModalRef.current?.setCountDown(count--)
          } else {
            resetTimer()
          }
        }, 1000)
      }

      buyInModalRef.current?.setIsLoading(false, isWaitingListModal)
    },
    [isDefaultBuyInEnabled, table?.newGameEngine]
  )

  const updateBuyInData = (data, isWaitingListModal?): void => {
    const { reserveSeatTimer, reserveSeatMessage, reservedSeatId } = data

    /* We need to set reserve timer in both cases to handle the case
     ** where both users click 'take seat' button simultaneously
     */
    buyInModalRef.current?.setReserveTimer(reserveSeatTimer || 0)
    // Getting reserveSeatId as negative in case of Responsible Gaming in NGE
    if (
      ((isWaitingListModal && table.newGameEngine && isDefaultBuyInEnabled) || reserveSeatTimer || reserveSeatMessage) &&
      (reservedSeatId >= 0 || (table?.newGameEngine && reservedSeatId))
    ) {
      vibrate()
      joinGameInPressed.current = false
      updateModalUI(data, isWaitingListModal)
    } else {
      resetTimer()
      buyInModalRef.current?.hide()
    }
  }

  const getInitialBuyIn = (buyInData, buyInPercent): number =>
    Math.floor(buyInData.gameMinBuyIn + (buyInData.gameMaxBuyIn - buyInData.gameMinBuyIn) * (buyInPercent / 100))

  const show = async (
    gameState,
    seatId: number,
    tableIndex: number,
    autoOpen = false,
    messageCode?: BUY_IN_MESSAGE_CODE,
    isWaitingListModal?: boolean,
    onJoinWaitList?: (arg: number) => void
  ): Promise<void> => {
    if (store.AppStateStore.shouldShowRGModal() && !gameState.isPracticeGame) {
      GameLobbyUtils.showRGModal({ animate: true })
      return
    }
    try {
      if (table.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {

        // Check for state restriction
        const { isRestricted } = store.AppStateStore.getUserStateRestrictedInfo()
        if (!table?.c?.gameState?.isPracticeGame && isRestricted) {
          GameLobbyUtils.showStateBannedError()
          return
        }

        const res = await table.c?.reserveSeat(seatId, true)
        if (store.AppStateStore.isRgErrorCode(res?.messageCode)) {
          GameLobbyUtils.showRGModal({ errorCode: res?.messageCode, animate: true })
          return
        }

        if (store.AppStateStore.isStateBannedCode(res?.messageCode)) {
          GameLobbyUtils.showStateBannedError(res.message)
          return
        }

        const maxBuyIn = gameState.gameMaxBuyIn
        if (gameState.userStake >= maxBuyIn) {
          table.c?.joinGame(seatId, maxBuyIn, false)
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
      sharedComponents.tableTabs?.current?.setTabTimer(tableIndex, '!')
      // StatusBar.setHidden(false)
      currGameState.current = gameState

      const { gameBigBlind, gameSmallBlind, gameId, isPracticeGame } = gameState
      const listType = getGameListType(gameState)
      setData({ ...data, gameBigBlind, gameSmallBlind, gameId, listType, isPracticeGame, isWaitingListModal, onJoinWaitList })

      buyInModalRef.current?.setIsLoading(true)
      buyInModalRef.current?.show()
      await delay(100)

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
        const buyInData =
          isWaitingListModal && table.newGameEngine && isDefaultBuyInEnabled ? gameState : await table.c?.reserveSeat(seatId, true)
        if (store.AppStateStore.isRgErrorCode(buyInData.messageCode)) {
          GameLobbyUtils.showRGModal({ errorCode: buyInData.messageCode, animate: false })
          buyInModalRef.current.hide()
          return
        }

        if (store.AppStateStore.isStateBannedCode(buyInData?.messageCode)) {
          GameLobbyUtils.showStateBannedError(buyInData.message)
          return
        }

        if (buyInData) {
          buyInData.initialBuyIn = getInitialBuyIn(buyInData, buyInPercent)
          updateBuyInData(buyInData, isWaitingListModal)
        }
      } else {
        gameState.initialBuyIn = getInitialBuyIn(gameState, buyInPercent)
        updateBuyInData({ ...gameState, ...(messageCode && { messageCode }) })
      }
    } catch (e) {
      updateBuyInData({
        reservedSeatId: seatId,
        reserveSeatMessage: 'Something Went Wrong',
        messageCode: BUY_IN_MESSAGE_CODE.SOMETHING_WENT_WRONG
      })
      Logger.error(`Poker Modal Buy In Show fn - ${e}`, e)
    }
  }

  const hide = useRef((): void => {
    resetTimer()
    currGameState.current?.setState({ isBuyInOpen: false })

    const tableIndex = store.PokerTables.openTables.findIndex((currTable) => currTable === table)
    if (tableIndex >= 0) {
      sharedComponents.tableTabs.current?.hideTabTimer(tableIndex)
    }
    // StatusBar.setHidden(true)
    Keyboard.dismiss()
    buyInModalRef.current?.hide()
  }).current

  const onBuyinPreferencesClick = useRef((): void => {
    sharedComponents.settings.current?.show(store.PokerTables?.activeTable as PokerTableType, TAB_ITEMS.BUY_IN)
  }).current

  useEffect(() => () => resetTimer(), [])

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
      newGameEngine={table.newGameEngine}
      isDefaultBuyInEnabled={isDefaultBuyInEnabled}
      isWaitingListModal={data.isWaitingListModal}
      onJoinWaitList={data.onJoinWaitList}
      onBuyinPreferencesClick={onBuyinPreferencesClick}
    />
  )
})

PokerModalBuyIn.displayName = 'PokerModalBuyIn'
