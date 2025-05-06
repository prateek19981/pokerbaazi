import React, { forwardRef, memo, useEffect, useImperativeHandle, useReducer, useRef, useState } from 'react'
import { ActivityIndicator, BackHandler, Keyboard, StatusBar, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomPressable, CustomText, CustomTextInput, RangeSlider, SliderType, SwipeModal, StateRestrictNudge } from '@components'
import {
  convertNumberToCommasKLC,
  Device,
  Logger,
  PLOTLINE_EVENTS,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  trackPlotlineEvent
} from '@utils'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { COIN_TYPE, GAME_LIST_TYPE, GAME_TYPE, GameVariants, LOBBY_ID } from '@constants'
import { BUY_IN_SETTINGS_OPTIONS, useStores } from '@models'
import { LobbyBuyInModalComponentProps } from './lobby-buyin-modal.props'
import { makeStyles } from './lobby-buyin-modal.styles'
import { ModalAnimation, ModalType } from '@baazi-games/rn-components-swipe-modal'
import { observer } from 'mobx-react-lite'
import EditIcon from '../../../poker-tables/poker-modals/poker-modal-buy-in/assets/edit-icon.svg'

const ACTIONS = {
  INPUT: 'INPUT',
  MIN_BUY_IN: 'MIN_BUY_IN',
  MID_BUY_IN: 'MID_BUY_IN',
  MAX_BUY_IN: 'MAX_BUY_IN',
  TOPUP_MESSAGE: 'TOPUP_MESSAGE',
  BALANCE: 'BALANCE',
  SHOW_TRUE_ERROR: 'SHOW_TRUE_ERROR',
  SHOW_FALSE_ERROR: 'SHOW_FALSE_ERROR',
  SHOW_ADD_CASH: 'SHOW_ADD_CASH'
}

const reducer = (state: any, action: any) => {
  const { type, payload } = action
  switch (type) {
    case ACTIONS.INPUT:
      return {
        ...state,
        inputText: payload.inputText
      }
    case ACTIONS.MIN_BUY_IN:
      return {
        ...state,
        minBuyInText: payload.minBuyInText
      }
    case ACTIONS.MID_BUY_IN: {
      return {
        ...state,
        midBuyInText: payload.midBuyInText
      }
    }
    case ACTIONS.MAX_BUY_IN:
      return {
        ...state,
        maxBuyInText: payload.maxBuyInText
      }
    case ACTIONS.TOPUP_MESSAGE:
      return {
        ...state,
        topUpMessage: payload.topUpMessage
      }
    case ACTIONS.BALANCE:
      return {
        ...state,
        balanceText: payload.balanceText
      }
    case ACTIONS.SHOW_TRUE_ERROR:
      return {
        ...state,
        showTrueError: payload.showTrueError
      }
    case ACTIONS.SHOW_FALSE_ERROR:
      return {
        ...state,
        showFalseError: payload.showFalseError
      }
    case ACTIONS.SHOW_ADD_CASH:
      return {
        ...state,
        showAddCash: payload.showAddCash
      }
    default:
      return state
  }
}

const LobbyBuyInModalComponent = memo(
  forwardRef((props: LobbyBuyInModalComponentProps, ref) => {
    const {
      smallBlind,
      bigBlind,
      gameId,
      screenName,
      onModalHide,
      onPress,
      buyInData,
      handleBuyInData,
      modalLoaderRef,
      modalLoaderContainerRef,
      displayLoader,
      keyboardVerticalOffset,
      listType
    } = props
    const store = useStores()
    const navigation = useNavigation()

    const isPracticeGame = !Device.isFull || listType === GAME_LIST_TYPE.PRACTICE_GAME
    const addCashButtonWidth = isPracticeGame ? 124 : 85
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)
    const buyInRef = useRef(null)
    const sliderRef = useRef(null)

    const initialState = {
      inputText: '',
      minBuyInText: '',
      midBuyInText: '',
      maxBuyInText: '',
      topUpMessage: '',
      balanceText: '',
      showTrueError: false,
      showFalseError: false,
      showAddCash: true
    }

    const [buyInState, dispatch] = useReducer(reducer, initialState)
    const [sliderWidth, setSliderWidth] = useState<number>(0)

    const setBuyInInput = useRef((value) => {
      dispatch({ type: ACTIONS.INPUT, payload: { inputText: `${value}` } })
    }).current

    const setSliderContent = useRef((value) => {
      handleBuyInData({
        sliderContent: `${value}`
      })
    }).current

    const setMinBuyInRef = useRef((value) => {
      dispatch({ type: ACTIONS.MIN_BUY_IN, payload: { minBuyInText: `${value}` } })
    }).current

    const setMidBuyInRef = useRef((value) => {
      dispatch({ type: ACTIONS.MID_BUY_IN, payload: { midBuyInText: `${value}` } })
    }).current

    const setMaxBuyInRef = useRef((value) => {
      dispatch({ type: ACTIONS.MAX_BUY_IN, payload: { maxBuyInText: `${value}` } })
    }).current

    const setTopUpMessageRef = useRef((value) => {
      dispatch({ type: ACTIONS.TOPUP_MESSAGE, payload: { topUpMessage: `${value}` } })
    }).current

    const setErrorTrueRef = useRef((value: 'flex' | 'none') => {
      dispatch({ type: ACTIONS.SHOW_TRUE_ERROR, payload: { showTrueError: value === 'flex' } })
    }).current

    const setErrorFalseRef = useRef((value: 'flex' | 'none') => {
      dispatch({ type: ACTIONS.SHOW_FALSE_ERROR, payload: { showFalseError: value === 'flex' } })
    }).current

    const toggleAddCash = useRef((value: 'flex' | 'none') => {
      dispatch({ type: ACTIONS.SHOW_ADD_CASH, payload: { showAddCash: value === 'flex' } })
    }).current

    const setBuyInData = useRef((minBuyIn: number, maxBuyIn: number) => {
      setSliderContent(maxBuyIn)
      sliderRef.current.setValue(maxBuyIn)
    }).current

    const setBalance = useRef((balance: number) => {
      dispatch({ type: ACTIONS.BALANCE, payload: { balanceText: `${convertNumberToCommasKLC(balance)}` } })
    }).current

    const setSliderValue = (value: number) => {
      if (buyInData.sliderContent) {
        setSliderContent(value)
        dispatch({ type: ACTIONS.INPUT, payload: { inputText: `${value}` } })
      }
    }

    const validateBuyInAmount = (changeSliderValue = true): void  => {
      let validatedValue = buyInData.sliderContent
      if (parseInt(buyInData.sliderContent) < buyInData.minBuyIn) {
        validatedValue = String(buyInData.minBuyIn)
        handleBuyInData({ sliderContent: String(buyInData.minBuyIn) })
      } else if (parseInt(buyInData.sliderContent) > buyInData.maxBuyIn) {
        validatedValue = String(buyInData.maxBuyIn)
        handleBuyInData({ sliderContent: String(buyInData.maxBuyIn) })
      }

      setBuyInInput(validatedValue)
      if (changeSliderValue) {
        sliderRef.current && sliderRef.current.setValue(parseInt(validatedValue))
      }
    }

    const changeText = (value: string | any | ((prevState: string) => string)): void  => {
      value = value.replace(/\D/g, '')
      value = value ? parseInt(value) : ''
      if (value !== '' && !isNaN(value)) {
        setSliderContent(value)
        sliderRef.current.setValue(value)
      }

      setBuyInInput(value)
    }

    const show = () => {
      if (!buyInRef?.current) {
        Logger.log(`Screen: poker-modal-buy-in, method: show, ref: buyInRef, refValue: ${buyInRef}`)
      }
      buyInRef.current && buyInRef.current.show()
    }

    const hide = () => {
      if (!buyInRef?.current) {
        Logger.log(`Screen: poker-modal-buy-in, method: hide, ref: buyInRef, refValue: ${buyInRef}`)
      }
      buyInRef.current?.hide()
    }

    const onPressBuyIn = (): void => {
      validateBuyInAmount(false)
      onPress?.(parseInt(buyInData.sliderContent))
      // setBuyInInput(buyInData.maxBuyIn)
      // sliderRef.current && sliderRef.current.setValue(buyInData.maxBuyIn)
      // setSliderContent(buyInData.maxBuyIn)
    }

    const goToAddCash = (): void => {
      if (isPracticeGame) {
        store.CashierStore.claimPracticeChips()
      } else {
        trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore, {
          clicked_item_text: 'ADD CASH',
          clicked_item_section: 'BuyIn Popup',
          gameType: GameVariants[gameId],
          listType,
          screenName: store.NavigationState.currentRouteName || '',
          bigBlind
        })
        onModalHide()
        navigation.navigate('CashierAddCash', { goBackRoute: screenName })
      }
    }

    const onBuyInShortcutPress = useRef((value) => {
      setSliderContent(value)
      sliderRef.current?.setValue(value)
      setBuyInInput(value)
    }).current

    useImperativeHandle(ref, () => ({
      show,
      hide,
      setBuyInInput,
      setSliderContent,
      setMinBuyInRef,
      setMidBuyInRef,
      setMaxBuyInRef,
      setBuyInData,
      setBalance,
      setTopUpMessageRef,
      setErrorFalseRef,
      setErrorTrueRef,
      toggleAddCash
    }))

    const stateRestrictionInfo = !isPracticeGame ? store.AppStateStore.getUserStateRestrictedInfo('CASH_BUYIN') : {}
    const isBuyInDisabled = stateRestrictionInfo?.isRestricted

    return (
      <SwipeModal
        tag={'ZoomGameBuyIn'}
        ref={buyInRef}
        onBackdropPress={onModalHide}
        showHeader={false}
        animationOffset={-500}
        containerStyle={styles.ModalContainer}
        loaderContainerStyle={styles.LoaderContainer}
        modalStyle={styles.Modal}
        avoidKeyboard={true}
        keyboardVerticalOffset={keyboardVerticalOffset}
        enableSwipe={false}
        loaderRef={modalLoaderRef}
        loaderContainerRef={modalLoaderContainerRef}
        modalType={ModalType.REANIMATED}
        inOutAnimation={ModalAnimation.SPRING}
        springConfig={{ damping: 12, mass: 0.55 }}
      >
        <CustomPressable animated={false} style={styles.Container} onPress={Keyboard.dismiss}>
          <View style={styles.Header}>
            <CustomFastText style={styles.Title}>
              {`${smallBlind}/${bigBlind} `}
              {gameId ? GameVariants[gameId].toUpperCase() : ''}
            </CustomFastText>
          </View>
          <View>
            <View style={styles.ContentContainer}>
              {buyInState.showAddCash
                ? (
                  <View style={styles.AddCashProgressContainer}>
                    <View testID="lobby-buyin-modal-balance" style={styles.BalanceContainer}>
                      <CustomFastText style={styles.Balance}>{translate('pokerTable.balance')}: </CustomFastText>
                      <CustomTextInput
                        style={[styles.Balance, styles.FS17]}
                        editable={false}
                        pointerEvents={'none'}
                        underlineColorAndroid={null}
                        value={buyInState.balanceText}
                      />
                    </View>
                    <CustomPressable
                      testID="lobby-buyin-modal-add-cash-button"
                      animated={true}
                      style={[styles.AddCashButton, { width: addCashButtonWidth }]}
                      onPress={goToAddCash}
                    >
                      <CustomFastText style={styles.SmallText}>
                        {isPracticeGame ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                      </CustomFastText>
                    </CustomPressable>
                  </View>
                )
                : null}
              {buyInState.showFalseError && (
                <View>
                  <CustomFastText style={styles.BuyInText}>{translate('pokerTable.buyIn')}</CustomFastText>
                  <View style={styles.BuyInInputContainer}>
                    <EditIcon style={styles.EditIcon} />
                    <CustomTextInput
                      testID="lobby-buyin-modal-buyin-input"
                      style={styles.BuyInInput}
                      onChangeText={changeText}
                      onBlur={() => validateBuyInAmount(true)}
                      keyboardType={'number-pad'}
                      maxLength={7}
                      returnKeyType={'done'}
                      underlineColorAndroid={null}
                      value={buyInState.inputText}
                    />
                  </View>
                  <View style={styles.SliderContainer}>
                    <RangeSlider
                      ref={sliderRef}
                      step={bigBlind || 1}
                      sliderWidth={sliderWidth}
                      min={buyInData.minBuyIn}
                      max={buyInData.maxBuyIn}
                      single={true}
                      sliderType={SliderType.REANIMATED}
                      rangeValue={+buyInData.sliderContent}
                      onValueChange={setSliderValue}
                      thumbWidth={70}
                      thumbHeight={35}
                    />
                  </View>
                  <View style={styles.BuyInLabelContainer} onLayout={({ nativeEvent }) => setSliderWidth(nativeEvent.layout.width)}>
                    <CustomText
                      testID="lobby-buyin-modal-min-buyin"
                      style={styles.BuyInLabel}
                      onPress={() => onBuyInShortcutPress(buyInState.minBuyInText)}
                    >{`₹${convertNumberToCommasKLC(buyInState.minBuyInText, false, true)}`}</CustomText>
                    {Number(buyInState.midBuyInText) > 0
                      ? (
                        <CustomText
                          testID="lobby-buyin-modal-mid-buyin"
                          style={styles.BuyInLabel}
                          onPress={() => onBuyInShortcutPress(buyInState.midBuyInText)}
                        >{`₹${convertNumberToCommasKLC(buyInState.midBuyInText, false, true)}`}</CustomText>
                      )
                      : null}
                    <CustomText
                      testID="lobby-buyin-modal-max-buyin"
                      style={styles.BuyInLabel}
                      onPress={() => onBuyInShortcutPress(buyInState.maxBuyInText)}
                    >{`₹${convertNumberToCommasKLC(buyInState.maxBuyInText, false, true)}`}</CustomText>
                  </View>
                  {stateRestrictionInfo?.nudgeVisible && (
                    <StateRestrictNudge
                      title={stateRestrictionInfo?.title}
                      subTitle={stateRestrictionInfo?.subTitle}
                      isRestricted={stateRestrictionInfo?.isRestricted}
                      style={styles.StateRestrictNudge}
                    />
                  )}
                  <CustomPressable
                    testID="lobby-buyin-modal-buyin-button"
                    animated={true}
                    style={[styles.BuyInButton, isBuyInDisabled && styles.BuyInButtonDisabled]}
                    onPress={onPressBuyIn}
                    disabled={isBuyInDisabled}
                  >
                    <CustomFastText style={styles.BuyInButtonText}>{translate('pokerTable.buyIn')}</CustomFastText>
                    <View style={[styles.BuyInLoaderContainer, displayLoader && styles.DisplayBuyInLoader]}>
                      <ActivityIndicator size={'small'} color={colors.palette.white} />
                    </View>
                  </CustomPressable>
                </View>
              )}
              <View style={[styles.TopupErrorMessageContainer, buyInState.showTrueError && styles.ShowTrueError]}>
                <CustomTextInput
                  style={styles.AvailabilityMessage}
                  editable={false}
                  pointerEvents={'none'}
                  multiline={true}
                  underlineColorAndroid={colors.palette.transparent}
                  value={buyInState.topUpMessage}
                />
              </View>
            </View>
          </View>
        </CustomPressable>
      </SwipeModal>
    )
  })
)

interface ZoomModalBuyInProps {
  keyboardVerticalOffset?: number
}

export const LobbyBuyInModal = observer((props: ZoomModalBuyInProps) => {
  const zoomGameBuyIn = useRef<any>(null)
  const modalLoaderRef = useRef<View>(null)
  const modalLoaderContainerRef = useRef<View>(null)
  const zoomGameSelected = useRef<any>(null)
  const buyInEnabledRef = useRef(true)
  const isShowingModal = useRef(false)

  const store = useStores()
  const { buyInModalData } = store.BuyinModalStore
  const [data, setData] = useState({
    tableId: null,
    bigBlind: null,
    smallBlind: null,
    gameId: 1,
    reservedSeatId: 2,
    lobbyId: 1,
    listType: null,
    screenName: null
  })

  const [buyInData, setBuyInState] = useState({
    minBuyIn: 0,
    maxBuyIn: 0,
    sliderContent: '0',
    reserveSeatActionMessage: '',
    reserveTimer: 0
  })

  const [displayLoader, setDisplayLoader] = useState<boolean>(false)

  const handleBuyInData = useRef((data) => {
    setBuyInState((prevState) => ({
      ...prevState,
      ...data
    }))
  }).current

  const validateBuyInValues = ({ minBuyIn, maxBuyIn, balance, errorMessage }) => {
    if (maxBuyIn && minBuyIn && maxBuyIn < minBuyIn) {
      zoomGameBuyIn.current?.setErrorFalseRef('none')
      zoomGameBuyIn.current?.setErrorTrueRef('flex')
      zoomGameBuyIn.current?.setTopUpMessageRef(
        `Invalid Config. Maximum Buy In(${convertNumberToCommasKLC(maxBuyIn)}) is less than Minimum Buy In(${convertNumberToCommasKLC(minBuyIn)})`
      )
    } else if (balance < minBuyIn) {
      zoomGameBuyIn.current?.setErrorFalseRef('none')
      zoomGameBuyIn.current?.setErrorTrueRef('flex')
      zoomGameBuyIn.current?.setTopUpMessageRef(translate('pokerTable.topUpInsufficientFunds'))
    } else if ((!minBuyIn && minBuyIn !== 0) || (!maxBuyIn && maxBuyIn !== 0) || (!balance && balance !== 0)) {
      zoomGameBuyIn.current?.setErrorFalseRef('none')
      zoomGameBuyIn.current?.setErrorTrueRef('flex')
      zoomGameBuyIn.current?.toggleAddCash('none')
      zoomGameBuyIn.current?.setTopUpMessageRef(errorMessage || translate('pokerTable.somethingWentWrong'))
    } else {
      zoomGameBuyIn.current?.setErrorFalseRef('flex')
      zoomGameBuyIn.current?.setErrorTrueRef('none')
      zoomGameBuyIn.current?.toggleAddCash('flex')
    }
  }

  const getInitialBuyIn = (buyInData, buyInPercent) =>
    Math.floor(buyInData.gameMinBuyIn + (buyInData.gameMaxBuyIn - buyInData.gameMinBuyIn) * (buyInPercent / 100))

  const updateModalUI = useRef((data) => {
    const { minBuyIn, maxBuyIn, balance, bigBlind, gameId } = data
    const roundedMinBuyIn = Math.ceil(minBuyIn)
    let roundedMaxBuyIn = Math.floor(maxBuyIn)
    let roundedMidBuyIn = 0
    let roundedBuyIn = Math.floor(maxBuyIn)

    const cashGameBuyInPercent = store.AppStaticConfigStore.cashGameBuyInPercent
    const key = `${gameId}_${bigBlind}`
    const buyInPercent = cashGameBuyInPercent[key] ?? 100
    const buyInData = {
      gameMinBuyIn: minBuyIn,
      gameMaxBuyIn: maxBuyIn
    }
    roundedBuyIn = getInitialBuyIn(buyInData, buyInPercent)

    if (balance || balance === 0) {
      zoomGameBuyIn.current?.setBalance(balance)
    }

    validateBuyInValues(data)

    if (balance < maxBuyIn && balance > minBuyIn) {
      roundedMaxBuyIn = Math.floor(balance)
      if (roundedBuyIn > balance) roundedBuyIn = Math.floor(balance)
    }

    if (roundedMaxBuyIn / 2 > roundedMinBuyIn) {
      roundedMidBuyIn = Math.round(roundedMaxBuyIn / 2)
    }

    const tableBuyInSettings = store.PokerTables.pokerTableSettings.tableBuyInSettings
    const isDefaultBuyInEnabled = store.AppStaticConfigStore.gameSettingsConfig?.defaultBuyinEnabled && tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN]
    if (isDefaultBuyInEnabled) roundedBuyIn = Math.floor((tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT] / 100) * maxBuyIn)
    if (roundedBuyIn < roundedMinBuyIn) roundedBuyIn = roundedMinBuyIn
    if (roundedBuyIn > roundedMaxBuyIn) roundedBuyIn = roundedMaxBuyIn

    if (maxBuyIn < minBuyIn) {
      return
    }

    zoomGameBuyIn.current?.setMinBuyInRef(roundedMinBuyIn)
    zoomGameBuyIn.current?.setMidBuyInRef(roundedMidBuyIn)
    zoomGameBuyIn.current?.setMaxBuyInRef(roundedMaxBuyIn)
    zoomGameBuyIn.current?.setBuyInInput(roundedBuyIn)
    handleBuyInData({
      minBuyIn: roundedMinBuyIn,
      maxBuyIn: roundedMaxBuyIn,
      sliderContent: `${roundedBuyIn}`
    })
  }).current

  const hideModalLoader = useRef(() => {
    modalLoaderContainerRef.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
    modalLoaderRef.current?.setNativeProps({ animating: false })
  }).current

  const showModalLoader = useRef(() => {
    modalLoaderContainerRef.current?.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
    modalLoaderRef.current?.setNativeProps({ animating: true })
  }).current

  const showRing = useRef(async (data) => {
    let updatedData
    try {
      const { balance, practiceBalance } = await store.PokerTables.getUserBalance()
      updatedData = { ...data, balance: data.coinTypeId === COIN_TYPE.CASH ? balance : practiceBalance }
    } catch (e) {
      updatedData = { ...data, minBuyIn: undefined, maxBuyIn: undefined, balance: undefined, errorMessage: e }
    }
    return updatedData
  }).current

  const showZoom = useRef(async (data) => {
    let updatedData
    try {
      // No need to join lobby again in case of join similar

      // FIXME - Join room request resolved value issue
      // eslint-disable-next-line no-async-promise-executor
      const joinZoomLobby = new Promise(async (resolve) => {
        const backupJoinZoomLobby = setTimeout(() => {
          resolve(store.PokerTables.joinZoomLobby(zoomGameSelected.current?.roomName, zoomGameSelected.current.serverAddress))
          Logger.log('Backup joinZoomLobby being called')
        }, 3000)
        const realJoinZoomLobby = await store.PokerTables.joinZoomLobby(
          zoomGameSelected.current.roomName,
          zoomGameSelected.current.serverAddress
        )
        resolve(realJoinZoomLobby)
        clearTimeout(backupJoinZoomLobby)
      })

      Logger.info('lobby-modal-buy-in', 'Going to join zoom lobby')
      await joinZoomLobby
      Logger.info('lobby-modal-buy-in', 'joined zoom lobby')
      Logger.info('lobby-modal-buy-in', 'Going to get user balance info')
      const response = await store.ngeLobbyConnector[data.serverAddress].getUserBalanceInfo(data.roomName)
      Logger.info('lobby-modal-buy-in', 'Got user balance info', response)
      updatedData = { ...data, ...response }
    } catch (e) {
      updatedData = { ...data, minBuyIn: undefined, maxBuyIn: undefined, balance: undefined, errorMessage: e }
    }
    return updatedData
  }).current

  const show = useRef(async (data) => {
    buyInEnabledRef.current = true
    isShowingModal.current = true
    zoomGameSelected.current = data
    showModalLoader()
    zoomGameBuyIn.current?.show()

    let updatedData
    if (data.lobbyId === LOBBY_ID.ZOOM_GAME) {
      updatedData = await showZoom(data)
    } else if (data.lobbyId === LOBBY_ID.RING_GAME) {
      updatedData = await showRing(data)
    }

    setData({ ...data })
    hideModalLoader()
    updateModalUI(updatedData)
  }).current

  const hide = useRef(() => {
    Keyboard.dismiss()
    isShowingModal.current = false
    zoomGameBuyIn.current?.hide()
    handleBuyInData({
      minBuyIn: 0,
      maxBuyIn: 0,
      sliderContent: '0'
    })
    hideModalLoader()
    setDisplayLoader(false)
    store.BuyinModalStore.setBuyInModalData(null)
  }).current

  const handlePlotLineEvent = () => {
    const { listType, bigBlind, gameId } = data

    trackPlotlineEvent(PLOTLINE_EVENTS.GAME_TABLE_BUY_IN, {
      listType,
      gameType: GameVariants[gameId],
      bigBlind
    })
  }

  const onBuyInPress = async (buyInAmt) => {
    let buyInAmount =  buyInAmt
    if (buyInData?.maxBuyIn){
      buyInAmount = Math.min(Math.max(buyInData.minBuyIn, buyInAmount), buyInData.maxBuyIn)
    }
    setDisplayLoader(true)
    store.PokerTables.setCashGamesRecentlyPlayedFrequency(
      zoomGameSelected?.current?.gameId || 0,
      zoomGameSelected?.current?.smallBlind || 0,
      zoomGameSelected?.current?.bigBlind || 0,
      zoomGameSelected?.current?.coinTypeId === COIN_TYPE.CASH,
      zoomGameSelected?.current?.coinTypeId === COIN_TYPE.PRACTICE,
      zoomGameSelected?.current?.lobbyId
    )
    if (buyInEnabledRef.current) {
      const { roomName, serverAddress, sitOutRefId, prevUniquePlayerId, bigBlind, miniGameTypeId, coinType, configId } =
        zoomGameSelected?.current || {}
      buyInEnabledRef.current = false
      if (zoomGameSelected?.current?.lobbyId === LOBBY_ID.ZOOM_GAME) {
        await store.PokerTables.joinZoomGameRequest({
          buyInAmount,
          roomName,
          serverAddress,
          reJoin: !!sitOutRefId,
          uniquePlayerId: sitOutRefId,
          isJoinSimilar: false,
          prevUniquePlayerId,
          bigBlind: zoomGameSelected?.current.bigBlind
        })
      } else if (zoomGameSelected?.current?.lobbyId === LOBBY_ID.RING_GAME) {
        await store.PokerTables.joinGameRequest(configId, buyInAmount, GAME_TYPE.RING_GAME, bigBlind, miniGameTypeId, coinType)
      }
    }
    handlePlotLineEvent()
    store.BuyinModalStore.setBuyInModalData(null)
  }

  const hideModalOnBackPress = useRef(() => {
    const isModalShown = isShowingModal.current
    hide()

    // when TRUE, it closes the modal; otherwise moves back to the previous screen
    return isModalShown
  }).current

  useEffect(() => {
    if (buyInModalData) {
      show(buyInModalData)
    } else {
      hide()
    }
  }, [buyInModalData])

  // listener for back button (ANDROID only)
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', hideModalOnBackPress)
    return () => {
      subscription?.remove?.()
    }
  }, [])

  return (
    <LobbyBuyInModalComponent
      ref={zoomGameBuyIn}
      smallBlind={data.smallBlind}
      bigBlind={data.bigBlind}
      gameId={data.gameId || 1} // gameId not coming in response
      lobbyId={data.lobbyId}
      listType={data.listType}
      screenName={data.screenName}
      onModalHide={hide}
      onPress={onBuyInPress}
      buyInData={buyInData}
      modalLoaderRef={modalLoaderRef}
      modalLoaderContainerRef={modalLoaderContainerRef}
      displayLoader={displayLoader}
      handleBuyInData={handleBuyInData}
      keyboardVerticalOffset={props.keyboardVerticalOffset || (-StatusBar.currentHeight || 0)}
    />
  )
})
