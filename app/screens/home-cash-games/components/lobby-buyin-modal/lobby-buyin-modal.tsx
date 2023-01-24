import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { ButtonType, CustomImage, CustomPressable, CustomText, CustomTextInput, RangeSlider, SwipeModal } from '@components'
import { convertNumberToCommasKLC, Device, images, Logger, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { Sentry } from '@services'
import { COIN_TYPE, GAME_LIST_TYPE, GAME_TYPE, GameVariants, LOBBY_ID } from '@constants'
import { useStores } from '@models'

import { LobbyBuyInModalComponentProps } from './lobby-buyin-modal.props'
import { makeStyles } from './lobby-buyin-modal.styles'

const LobbyBuyInModalComponent = memo(
  forwardRef((props: LobbyBuyInModalComponentProps, ref) => {
    const { smallBlind, bigBlind, gameId, onModalHide, onPress, buyInData, handleBuyInData, modalLoaderRef, modalLoaderContainerRef, loaderRef, loaderContainerRef, keyboardVerticalOffset } = props
    const store = useStores()
    const navigation = useNavigation()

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
      sliderRef.current.setSliderRange(minBuyIn, maxBuyIn)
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
      if (parseInt(buyInData.sliderContent) < buyInData.minBuyIn) {
        handleBuyInData({ sliderContent: String(buyInData.minBuyIn), })
      } else if (parseInt(buyInData.sliderContent) > buyInData.maxBuyIn) {
        handleBuyInData({ sliderContent: String(buyInData.maxBuyIn), })
      }

      setBuyInInput(buyInData.sliderContent)
      if (changeSliderValue) {
        sliderRef.current && sliderRef.current.setValue(parseInt(buyInData.sliderContent))
      }
    }

    const changeText = (value: string | any | ((prevState: string) => string)) => {
      value = value.replace(/^(?:0|[1-9]\d+|)?(?:.?\d{0,2})?$/g, '')
      value = value ? parseInt(value) : ''
      if (value !== '' && !isNaN(value)) {
        if (value > buyInData.maxBuyIn) {
          value = buyInData.maxBuyIn
        }
        if (value < buyInData.minBuyIn) {
          setSliderContent(buyInData.minBuyIn)
          sliderRef.current.setValue(buyInData.minBuyIn)
        } else {
          setSliderContent(value)
          sliderRef.current.setValue(value)
        }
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
      trackCustomEventFirebase(TRACK_EVENTS.BUYIN, store.AuthStore, {
        gameType: GameVariants[gameId],
        listType: GAME_LIST_TYPE[GAME_TYPE.ZOOM_GAME],
        bigBlind,
        buyinAmount: buyInData.sliderContent,
        screenName: store.NavigationState.currentRouteName || "",
      })
      onPress?.(parseInt(buyInData.sliderContent))
      // setBuyInInput(buyInData.maxBuyIn)
      // sliderRef.current && sliderRef.current.setValue(buyInData.maxBuyIn)
      // setSliderContent(buyInData.maxBuyIn)
    }

    const goToAddCash = () => {
      if (Device.isFull) {
        trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore, {
          clicked_item_text: 'ADD CASH',
          clicked_item_section: 'BuyIn Popup',
          gameType: GameVariants[gameId],
          listType: GAME_LIST_TYPE[GAME_TYPE.ZOOM_GAME],
          screenName: store.NavigationState.currentRouteName || "",
          bigBlind
        })
        closeModal()
        navigation.navigate('CashierAddCash')
      } else {
        store.CashierStore.claimPracticeChips()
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
      >
        <CustomPressable animated={false} style={styles.Container} onPress={Keyboard.dismiss}>
          <View style={styles.Header}>
            <View style={styles.Nodge} />
            <View style={styles.TitleContainer}>
              <CustomImage style={styles.Chips} source={images['image_chips']} />
              <CustomText style={styles.Title}>
                {`${bigBlind}/${smallBlind} `}({gameId ? GameVariants[gameId].toUpperCase() : ''})
              </CustomText>
            </View>
          </View>
          <View>
            <View style={styles.ContentContainer}>
              <View style={styles.AddCashProgressContainer} ref={addCashContainerRef}>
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
                <CustomPressable animated={true} style={styles.AddCashButton} onPress={goToAddCash}>
                  <CustomText style={styles.SmallText}>
                    {Device.isFull ? translate('pokerTable.addCash') : translate('pokerTable.claimFreeChips')}
                  </CustomText>
                </CustomPressable>
              </View>
              <View ref={errorFalseRef}>
                <CustomText style={styles.BuyInText}>{translate('pokerTable.buyIn')}</CustomText>
                <CustomTextInput
                  ref={inputRef}
                  style={styles.BuyInInput}
                  onChangeText={changeText}
                  onBlur={() => validateBuyInAmount(true)}
                  keyboardType={'number-pad'}
                  maxLength={7}
                  returnKeyType={'done'}
                  underlineColorAndroid={null}
                />
                <View style={styles.BuyInLabelContainer}>
                  <CustomTextInput
                    ref={minBuyInText}
                    style={styles.BuyInLabel}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                  <CustomTextInput
                    ref={maxBuyInText}
                    style={styles.BuyInLabel}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                </View>
                <View style={styles.SliderContainer}>
                  <RangeSlider
                    ref={sliderRef}
                    horizontal={true}
                    type={'value'}
                    step={smallBlind || 1}
                    handleSize={20}
                    barWidth={10}
                    snapping={true}
                    activeColor={colors.palette.black27}
                    inActiveColor={colors.palette.yellow42}
                    value={+buyInData.sliderContent}
                    onValueChange={setSliderValue}
                    debounceDelay={0}
                    sliderMax={buyInData.maxBuyIn}
                    sliderMin={buyInData.minBuyIn}
                    containerStyle={styles.SliderStyle}
                  />
                </View>
                <CustomPressable animated={true} style={styles.BuyInButton} onPress={onPressBuyIn} buttonType={ButtonType.LARGE}>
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

export const LobbyBuyinModal = forwardRef((props: ZoomModalBuyInProps, ref) => {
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
      zoomGameBuyIn.current && zoomGameBuyIn.current.setErrorFalseRef('none')
      zoomGameBuyIn.current && zoomGameBuyIn.current.setErrorTrueRef('flex')
      zoomGameBuyIn.current &&
        zoomGameBuyIn.current.setTopUpMessageRef(`Invalid Config. Maximum Buy In(${convertNumberToCommasKLC(maxBuyIn)}) is less than Minimum Buy In(${convertNumberToCommasKLC(minBuyIn)})`)
    }
    else if (balance < minBuyIn) {
      zoomGameBuyIn.current && zoomGameBuyIn.current.setErrorFalseRef('none')
      zoomGameBuyIn.current && zoomGameBuyIn.current.setErrorTrueRef('flex')
      zoomGameBuyIn.current &&
        zoomGameBuyIn.current.setTopUpMessageRef(translate('pokerTable.topUpInsufficientFunds'))
    }
    else if ((!minBuyIn && minBuyIn !== 0) || (!maxBuyIn && maxBuyIn !== 0) || (!balance && balance !== 0)) {
      zoomGameBuyIn.current && zoomGameBuyIn.current.setErrorFalseRef('none')
      zoomGameBuyIn.current && zoomGameBuyIn.current.setErrorTrueRef('flex')
      zoomGameBuyIn.current && zoomGameBuyIn.current.toggleAddCash('none')
      zoomGameBuyIn.current &&
        zoomGameBuyIn.current.setTopUpMessageRef(errorMessage || translate('pokerTable.somethingWentWrong'))
    }
    else {
      zoomGameBuyIn.current && zoomGameBuyIn.current.setErrorFalseRef('flex')
      zoomGameBuyIn.current && zoomGameBuyIn.current.setErrorTrueRef('none')
      zoomGameBuyIn.current && zoomGameBuyIn.current.toggleAddCash('flex')
    }
  }

  const updateModalUI = useRef((data) => {
    const { minBuyIn, maxBuyIn, balance } = data
    const roundedMinBuyIn = Math.ceil(minBuyIn)
    let roundedMaxBuyIn = Math.floor(maxBuyIn)

    if (balance || balance === 0) {
      zoomGameBuyIn.current && zoomGameBuyIn.current.setBalance(balance)
    }

    validateBuyInValues(data)

    if (balance < maxBuyIn && balance > minBuyIn) {
      roundedMaxBuyIn = Math.floor(balance)
    }

    if (maxBuyIn < minBuyIn) {
      return
    }

    zoomGameBuyIn.current && zoomGameBuyIn.current.setMinBuyInRef(roundedMinBuyIn)
    zoomGameBuyIn.current && zoomGameBuyIn.current.setMaxBuyInRef(roundedMaxBuyIn)
    zoomGameBuyIn.current && zoomGameBuyIn.current.setBuyInInput(roundedMaxBuyIn)
    handleBuyInData({
      minBuyIn: roundedMinBuyIn,
      maxBuyIn: roundedMaxBuyIn,
      sliderContent: `${roundedMaxBuyIn}`,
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

    const { smallBlind, bigBlind, tableId, lobbyId } = data
    setData({ ...data, smallBlind, bigBlind, tableId, lobbyId })
    hideModalLoader()
    updateModalUI(updatedData)
  }).current

  const hide = useRef((handleModal = true) => {
    Keyboard.dismiss()
    zoomGameBuyIn.current?.hide()
    store.PokerTables.setZoomBuyInOpen(false)
    const openedLobbyTables = store.PokerTables.openTables.find(table => table?.lobbyRoomName === zoomGameSelected.current?.roomName) ?? false
    handleModal && !openedLobbyTables && store.PokerTables.leaveZoomLobby()
    hideLoader()
    hideModalLoader()
  }).current

  const onBuyInPress = useRef(async (buyInAmount) => {
    showLoader()
    if (buyInEnabledRef.current) {
      buyInEnabledRef.current = false
      if (zoomGameSelected?.current?.lobbyId === LOBBY_ID.ZOOM_GAME) {
        await store.PokerTables.joinZoomGameRequest(
          {
            buyInAmount,
            roomName: zoomGameSelected.current.roomName,
            serverAddress: zoomGameSelected.current.serverAddress,
            reJoin: !!zoomGameSelected.current.sitOutRefId,
            uniquePlayerId: zoomGameSelected.current.sitOutRefId,
            isJoinSimilar: false,
            prevUniquePlayerId: zoomGameSelected.current.prevUniquePlayerId
          }
        )
      } else if (zoomGameSelected?.current?.lobbyId === LOBBY_ID.RING_GAME) {
        await store.PokerTables.joinGameRequest(zoomGameSelected?.current?.roomName, zoomGameSelected?.current?.serverAddress, zoomGameSelected?.current?.configId, buyInAmount, GAME_TYPE.RING_GAME)
      }
    }
    hide(false)

  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <LobbyBuyInModalComponent
      ref={zoomGameBuyIn}
      smallBlind={data.bigBlind}
      bigBlind={data.smallBlind}
      gameId={data.gameId || 1} // gameId not coming in response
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
