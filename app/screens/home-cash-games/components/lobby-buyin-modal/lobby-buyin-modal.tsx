import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomPressable, CustomText, CustomTextInput, RangeSlider, SliderType, SwipeModal } from '@components'
import { convertNumberToCommasKLC, Device, images, Logger, TRACK_EVENTS, trackCustomEventFirebase, trackPlotlineEvent, PLOTLINE_EVENTS } from '@utils'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { Sentry } from '@services'
import { COIN_TYPE, GAME_LIST_TYPE, GAME_TYPE, GameVariants, LOBBY_ID } from '@constants'
import { useStores } from '@models'

import { LobbyBuyInModalComponentProps } from './lobby-buyin-modal.props'
import { makeStyles } from './lobby-buyin-modal.styles'
import { ModalAnimation, ModalType } from '@baazi-games/rn-components-swipe-modal'

const LobbyBuyInModalComponent = memo(
  forwardRef((props: LobbyBuyInModalComponentProps, ref) => {
    const { smallBlind, bigBlind, gameId, lobbyId, onModalHide, onPress, buyInData, handleBuyInData, modalLoaderRef, modalLoaderContainerRef, loaderRef, loaderContainerRef, keyboardVerticalOffset, listType } = props
    const store = useStores()
    const navigation = useNavigation()

    const isPracticeGame = !Device.isFull || listType === GAME_LIST_TYPE.PRACTICE_GAME
    const addCashButtonWidth = isPracticeGame ? 110 : 85
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    const errorFalseRef = useRef<View>(null)

    const buyInRef = useRef(null)

    const inputRef = useRef(null)
    const balanceTextRef = useRef(null)
    const sliderRef = useRef(null)
    const topUpMessageRef = useRef(null)
    const errorTrueRef = useRef<View>(null)
    const addCashContainerRef = useRef<View>(null)

    const minBuyInText = useRef(null)
    const maxBuyInText = useRef(null)

    const [sliderWidth, setSliderWidth] = useState<number>(0)

    const setBuyInInput = useRef((value) => {
      inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
    }).current

    const setSliderContent = useRef((value) => {
      handleBuyInData({
        sliderContent: `${value}`,
      })
    }).current

    const setMinBuyInRef = useRef((value) => {
      minBuyInText.current.setNativeProps({ text: `${value}` })
    }).current

    const setMaxBuyInRef = useRef((value) => {
      maxBuyInText.current.setNativeProps({ text: `${value}` })
    }).current

    const setTopUpMessageRef = useRef((value) => {
      topUpMessageRef.current.setNativeProps({ text: `${value}` })
    }).current

    const setErrorTrueRef = useRef((value) => {
      errorTrueRef.current.setNativeProps({ display: `${value}` })
    }).current

    const setErrorFalseRef = useRef((value) => {
      errorFalseRef.current.setNativeProps({ display: `${value}` })
    }).current

    const toggleAddCash = useRef((value : 'flex' | 'none') => {
      addCashContainerRef.current && addCashContainerRef.current.setNativeProps({ display: value })
    }).current

    const setBuyInData = useRef((minBuyIn: number, maxBuyIn: number) => {
      setSliderContent(maxBuyIn)
      sliderRef.current.setValue(maxBuyIn)
    }).current

    const setBalance = useRef((balance: number) => {
      balanceTextRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(balance)}` })
    }).current

    const setSliderValue = (value: number) => {
      if (inputRef.current && buyInData.sliderContent) {
        setSliderContent(value)
        inputRef.current.setNativeProps({ text: `${value}` })
      }
    }

    const validateBuyInAmount = (changeSliderValue = true) => {
      let validatedValue = buyInData.sliderContent
      if (parseInt(buyInData.sliderContent) < buyInData.minBuyIn) {
        validatedValue = String(buyInData.minBuyIn)
        handleBuyInData({ sliderContent: String(buyInData.minBuyIn), })
      } else if (parseInt(buyInData.sliderContent) > buyInData.maxBuyIn) {
        validatedValue = String(buyInData.maxBuyIn)
        handleBuyInData({ sliderContent: String(buyInData.maxBuyIn), })
      }

      setBuyInInput(validatedValue)
      if (changeSliderValue) {
        sliderRef.current && sliderRef.current.setValue(parseInt(validatedValue))
      }
    }

    const changeText = (value: string | any | ((prevState: string) => string)) => {
      value = value.replace(/\D/g, '')
      value = value ? parseInt(value) : ''
      if (value !== '' && !isNaN(value)) {
        setSliderContent(value)
        sliderRef.current.setValue(value)
      }

      setBuyInInput(value)
    }

    const closeModal = useRef(() => {
      onModalHide()
    }).current

    const show = () => {
      if (!buyInRef?.current) {
        Sentry.log(`Screen: poker-modal-buy-in, method: show, ref: buyInRef, refValue: ${buyInRef}`)
      }
      buyInRef.current && buyInRef.current.show()
    }

    const hide = () => {
      if (!buyInRef?.current) {
        Sentry.log(`Screen: poker-modal-buy-in, method: hide, ref: buyInRef, refValue: ${buyInRef}`)
      }
      buyInRef.current?.hide()
    }

    const onPressBuyIn = () => {
      validateBuyInAmount(false)
      onPress?.(parseInt(buyInData.sliderContent))
      // setBuyInInput(buyInData.maxBuyIn)
      // sliderRef.current && sliderRef.current.setValue(buyInData.maxBuyIn)
      // setSliderContent(buyInData.maxBuyIn)
    }

    const goToAddCash = () => {
      if (isPracticeGame) {
        store.CashierStore.claimPracticeChips()
      } else {
        trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore, {
          clicked_item_text: 'ADD CASH',
          clicked_item_section: 'BuyIn Popup',
          gameType: GameVariants[gameId],
          listType,
          screenName: store.NavigationState.currentRouteName || "",
          bigBlind
        })
        closeModal()
        navigation.navigate('CashierAddCash', { goBackRoute: 'HomeCashGames', goBackRouteParams: { gameListType: GAME_LIST_TYPE.CASH_GAME, applyFilters: lobbyId === LOBBY_ID.ZOOM_GAME, flash: lobbyId === LOBBY_ID.ZOOM_GAME } })
      }
    }

    useImperativeHandle(ref, () => ({
      show,
      hide,
      setBuyInInput,
      setSliderContent,
      setMinBuyInRef,
      setMaxBuyInRef,
      setBuyInData,
      setBalance,
      setTopUpMessageRef,
      setErrorFalseRef,
      setErrorTrueRef,
      toggleAddCash,
    }))

    return (
      <SwipeModal
        tag={'ZoomGameBuyIn'}
        ref={buyInRef}
        onBackdropPress={closeModal}
        // onModalHide={closeModal}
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
            <View style={styles.Nodge} />
            <View style={styles.TitleContainer}>
              <CustomImage style={styles.Chips} source={images['image_chips']} />
              <CustomText style={styles.Title}>
                {`${smallBlind}/${bigBlind} `}
              </CustomText>
              <CustomText style={styles.Title}>({gameId ? GameVariants[gameId].toUpperCase() : ''})</CustomText>
            </View>
          </View>
          <View>
            <View style={styles.ContentContainer}>
              <View style={styles.AddCashProgressContainer} ref={addCashContainerRef}>
                <View testID='lobby-buyin-modal-balance' style={styles.BalanceContainer}>
                  <CustomText style={styles.Balance}>{translate('pokerTable.balance')}: </CustomText>
                  <CustomTextInput
                    ref={balanceTextRef}
                    style={[styles.Balance, styles.FS17]}
                    editable={false}
                    pointerEvents={'none'}
                    underlineColorAndroid={null}
                  />
                </View>
                <CustomPressable testID='lobby-buyin-modal-add-cash-button' animated={true} style={[styles.AddCashButton, { width: addCashButtonWidth }]} onPress={goToAddCash}>
                  <CustomText style={styles.SmallText}>
                    {isPracticeGame ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                  </CustomText>
                </CustomPressable>
              </View>
              <View ref={errorFalseRef}>
                <CustomText style={styles.BuyInText}>{translate('pokerTable.buyIn')}</CustomText>
                <CustomTextInput
                  testID='lobby-buyin-modal-buyin-input'
                  ref={inputRef}
                  style={styles.BuyInInput}
                  onChangeText={changeText}
                  onBlur={() => validateBuyInAmount(true)}
                  keyboardType={'number-pad'}
                  maxLength={7}
                  returnKeyType={'done'}
                  underlineColorAndroid={null}
                />
                <View style={styles.BuyInLabelContainer} onLayout={({ nativeEvent }) => setSliderWidth(nativeEvent.layout.width)}>
                  <CustomTextInput
                    testID='lobby-buyin-modal-min-buyin'
                    ref={minBuyInText}
                    style={styles.BuyInLabel}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                  <CustomTextInput
                    testID='lobby-buyin-modal-max-buyin'
                    ref={maxBuyInText}
                    style={styles.BuyInLabel}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                </View>
                <View style={styles.SliderContainer}>
                  <View style={styles.Slider}>
                    {!!sliderWidth && <RangeSlider
                      ref={sliderRef}
                      step={bigBlind || 1}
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
                <CustomPressable testID='lobby-buyin-modal-buyin-button' animated={true} style={styles.BuyInButton} onPress={onPressBuyIn}>
                  <CustomText style={styles.BuyInButtonText}>{translate('pokerTable.buyIn')}</CustomText>
                  <View style={styles.BuyInLoaderContainer} ref={loaderContainerRef}>
                    <ActivityIndicator ref={loaderRef} size={'small'} color={colors.palette.white} animating={false}/>
                  </View>
                </CustomPressable>
              </View>
              <View ref={errorTrueRef} style={styles.TopupErrorMessageContainer}>
                <CustomTextInput
                  ref={topUpMessageRef}
                  style={styles.AvailabilityMessage}
                  editable={false}
                  pointerEvents={'none'}
                  multiline={true}
                  underlineColorAndroid={null}
                />
              </View>
            </View>
          </View>
        </CustomPressable>
      </SwipeModal>
    )
  }),
)

interface ZoomModalBuyInProps {
  keyboardVerticalOffset?: number
}

export const LobbyBuyInModal = forwardRef((props: ZoomModalBuyInProps, ref) => {
  const zoomGameBuyIn = useRef(null)
  const modalLoaderRef = useRef<View>(null)
  const modalLoaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const loaderContainerRef = useRef<View>(null)
  const zoomGameSelected = useRef(null)
  const buyInEnabledRef = useRef(true)

  const store = useStores()
  const [data, setData] = useState({
    tableId: null,
    bigBlind: null,
    smallBlind: null,
    gameId: 1,
    reservedSeatId: 2,
    lobbyId: 1,
    listType: null
  })

  const [buyInData, setBuyInState] = useState({
    minBuyIn: 0,
    maxBuyIn: 0,
    sliderContent: '0',
    reserveSeatActionMessage: '',
    reserveTimer: 0,
  })

  const handleBuyInData = useRef((data) => {
    setBuyInState((prevState) => ({
      ...prevState,
      ...data,
    }))
  }).current

  const validateBuyInValues = ({ minBuyIn, maxBuyIn, balance, errorMessage }) => {
    if (maxBuyIn && minBuyIn && maxBuyIn < minBuyIn) {
      zoomGameBuyIn.current?.setErrorFalseRef('none')
      zoomGameBuyIn.current?.setErrorTrueRef('flex')
      zoomGameBuyIn.current?.setTopUpMessageRef(`Invalid Config. Maximum Buy In(${convertNumberToCommasKLC(maxBuyIn)}) is less than Minimum Buy In(${convertNumberToCommasKLC(minBuyIn)})`)
    }
    else if (balance < minBuyIn) {
      zoomGameBuyIn.current?.setErrorFalseRef('none')
      zoomGameBuyIn.current?.setErrorTrueRef('flex')
      zoomGameBuyIn.current?.setTopUpMessageRef(translate('pokerTable.topUpInsufficientFunds'))
    }
    else if ((!minBuyIn && minBuyIn !== 0) || (!maxBuyIn && maxBuyIn !== 0) || (!balance && balance !== 0)) {
      zoomGameBuyIn.current?.setErrorFalseRef('none')
      zoomGameBuyIn.current?.setErrorTrueRef('flex')
      zoomGameBuyIn.current?.toggleAddCash('none')
      zoomGameBuyIn.current?.setTopUpMessageRef(errorMessage || translate('pokerTable.somethingWentWrong'))
    }
    else {
      zoomGameBuyIn.current?.setErrorFalseRef('flex')
      zoomGameBuyIn.current?.setErrorTrueRef('none')
      zoomGameBuyIn.current?.toggleAddCash('flex')
    }
  }

  const getInitialBuyIn = (buyInData, buyInPercent) => {
    return Math.floor(buyInData.gameMinBuyIn + (buyInData.gameMaxBuyIn - buyInData.gameMinBuyIn) * (buyInPercent / 100))
  }

  const updateModalUI = useRef((data) => {
    const { minBuyIn, maxBuyIn, balance, bigBlind, gameId } = data

    const roundedMinBuyIn = Math.ceil(minBuyIn)
    let roundedMaxBuyIn = Math.floor(maxBuyIn)
    let roundedBuyIn = Math.floor(maxBuyIn)

    const cashGameBuyInPercent = store.AppStaticConfigStore.cashGameBuyInPercent
    const key = `${gameId}_${bigBlind}`
    const buyInPercent = cashGameBuyInPercent[key] ?? 100
    const buyInData = {
      gameMinBuyIn: minBuyIn,
      gameMaxBuyIn: maxBuyIn,
    }
    roundedBuyIn = getInitialBuyIn(buyInData, buyInPercent)

    if (balance || balance === 0) {
      zoomGameBuyIn.current?.setBalance(balance)
    }

    validateBuyInValues(data)

    if (balance < maxBuyIn && balance > minBuyIn) {
      roundedMaxBuyIn = Math.floor(balance)
      roundedBuyIn = Math.floor(balance)
    }

    if (maxBuyIn < minBuyIn) {
      return
    }

    zoomGameBuyIn.current?.setMinBuyInRef(roundedMinBuyIn)
    zoomGameBuyIn.current?.setMaxBuyInRef(roundedMaxBuyIn)
    zoomGameBuyIn.current?.setBuyInInput(roundedBuyIn)
    handleBuyInData({
      minBuyIn: roundedMinBuyIn,
      maxBuyIn: roundedMaxBuyIn,
      sliderContent: `${roundedBuyIn}`,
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

  const hideLoader = useRef(() => {
    loaderContainerRef.current?.setNativeProps({ display: 'none' })
    loaderRef.current?.setNativeProps({ animating: false })
  }).current

  const showLoader = useRef(() => {
    loaderContainerRef.current?.setNativeProps({ display: 'flex' })
    loaderRef.current?.setNativeProps({ animating: true })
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
    try { // No need to join lobby again in case of join similar

      // FIXME - Join room request resolved value issue
      // eslint-disable-next-line no-async-promise-executor
      const joinZoomLobby = new Promise(async resolve => {
        const backupJoinZoomLobby = setTimeout(_ => {
          resolve(store.PokerTables.joinZoomLobby(zoomGameSelected.current.roomName, zoomGameSelected.current.serverAddress))
          Logger.error("Backup joinZoomLobby being called")
        }, 3000)
        const realJoinZoomLobby = await store.PokerTables.joinZoomLobby(zoomGameSelected.current.roomName, zoomGameSelected.current.serverAddress)
        resolve(realJoinZoomLobby)
        clearTimeout(backupJoinZoomLobby)
      })

      Logger.info('lobby-modal-buy-in', 'Going to join zoom lobby')
      await joinZoomLobby
      Logger.info('lobby-modal-buy-in', 'joined zoom lobby')
      Logger.info('lobby-modal-buy-in', 'Going to get user balance info')
      const response = await store.zoomLobbyConnector[data.serverAddress].getUserBalanceInfo(data.roomName)
      Logger.info('lobby-modal-buy-in', 'Got user balance info', response)
      updatedData = { ...data, ...response }
    } catch (e) {
      updatedData = { ...data, minBuyIn: undefined, maxBuyIn: undefined, balance: undefined, errorMessage: e }
    }
    return updatedData
  }).current

  const show = useRef(async (data) => {
    store.PokerTables.setZoomBuyInOpen(true)
    buyInEnabledRef.current = true
    zoomGameSelected.current = data
    showModalLoader()
    zoomGameBuyIn.current?.show()

    let updatedData
    if (data.lobbyId === LOBBY_ID.ZOOM_GAME) {
      updatedData = await showZoom(data)
    } else if (data.lobbyId === LOBBY_ID.RING_GAME) {
      updatedData = await showRing(data)
    }

    const { smallBlind, bigBlind, tableId, lobbyId, listType } = data
    setData({ ...data, smallBlind, bigBlind, tableId, lobbyId, listType })
    hideModalLoader()
    updateModalUI(updatedData)
  }).current

  const hide = useRef((handleModal = true) => {
    Keyboard.dismiss()
    zoomGameBuyIn.current?.hide()
    store.PokerTables.setZoomBuyInOpen(false)
    const openedLobbyTables = store.PokerTables.openTables.find(table => table?.lobbyRoomName === zoomGameSelected.current?.roomName) ?? false
    handleModal && !openedLobbyTables && store.PokerTables.leaveZoomLobby()
    handleBuyInData({
      minBuyIn: 0,
      maxBuyIn: 0,
      sliderContent: 0,
    })
    hideLoader()
    hideModalLoader()
  }).current

  const handlePlotLineEvent = () => {
    const { listType, bigBlind, gameId } = data

    trackPlotlineEvent(PLOTLINE_EVENTS.GAME_TABLE_BUY_IN, {
      listType,
      gameType: GameVariants[gameId],
      bigBlind
    })
  }

  const onBuyInPress = async (buyInAmount) => {
    showLoader()
    store.PokerTables.setCashGamesRecentlyPlayedFrequency(
      zoomGameSelected?.current?.gameId || 0,
      zoomGameSelected?.current?.smallBlind || 0,
      zoomGameSelected?.current?.bigBlind || 0,
      zoomGameSelected?.current?.coinTypeId === COIN_TYPE.CASH,
      zoomGameSelected?.current?.coinTypeId === COIN_TYPE.PRACTICE,
      zoomGameSelected?.current?.lobbyId
    )
    if (buyInEnabledRef.current) {
      const { roomName, serverAddress, sitOutRefId, prevUniquePlayerId, bigBlind, miniGameTypeId, coinType, configId } = zoomGameSelected?.current || {}
      buyInEnabledRef.current = false
      if (zoomGameSelected?.current?.lobbyId === LOBBY_ID.ZOOM_GAME) {
        await store.PokerTables.joinZoomGameRequest(
          {
            buyInAmount,
            roomName,
            serverAddress,
            reJoin: !!sitOutRefId,
            uniquePlayerId: sitOutRefId,
            isJoinSimilar: false,
            prevUniquePlayerId,
            bigBlind: zoomGameSelected?.current.bigBlind
          }
        )
      } else if (zoomGameSelected?.current?.lobbyId === LOBBY_ID.RING_GAME) {
        await store.PokerTables.joinGameRequest(configId, buyInAmount, GAME_TYPE.RING_GAME, bigBlind, miniGameTypeId, coinType)
      }
    }
    handlePlotLineEvent()
    hide(false)
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <LobbyBuyInModalComponent
      ref={zoomGameBuyIn}
      smallBlind={data.smallBlind}
      bigBlind={data.bigBlind}
      gameId={data.gameId || 1} // gameId not coming in response
      lobbyId={data.lobbyId}
      listType={data.listType}
      onModalHide={hide}
      onPress={onBuyInPress}
      buyInData={buyInData}
      modalLoaderRef={modalLoaderRef}
      modalLoaderContainerRef={modalLoaderContainerRef}
      loaderRef={loaderRef}
      loaderContainerRef={loaderContainerRef}
      handleBuyInData={handleBuyInData}
      keyboardVerticalOffset={props.keyboardVerticalOffset || 0}
    />
  )
})
