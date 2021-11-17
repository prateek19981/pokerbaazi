import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import debounce from 'lodash/debounce'

import { CircularProgress, CustomImage, RangeSlider, SwipeModal } from '@components'
import { Device, AppHaptics, convertNumberToCommasKLC, images, trackCustomEventFB } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { Sentry } from '@services'
import { GameVariants } from '@constants'
import { config } from '@config'

import { PokerModalBuyInComponentProps, PokerModalBuyInProps } from './poker-modal-buy-in.props'
import { styles } from './poker-modal-buy-in.styles'

const screenId = 'PokerModalBuyIn'

const items = [{ name: 'Auto Top-up', isActive: false }, { name: 'Auto Re-buy', isActive: false }]

const PokerModalBuyInComponent = memo(
  forwardRef((props: PokerModalBuyInComponentProps, ref) => {
    const { resetTimer, unReserveSeat, joinGame, gameBigBlind, gameSmallBlind, gameId, onModalHide } = props
    const navigation = useNavigation()
    const store = useStores()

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

    const countDownRef = useRef<TextInput>(null)
    const inputRef = useRef<TextInput>(null)
    const reserveSeatMsgRef = useRef<TextInput>(null)
    const balanceTextRef = useRef<TextInput>(null)
    const balanceTextErrorRef = useRef<TextInput>(null)
    const addCashButtonRef = useRef<View>(null)
    const closeButtonRef = useRef<View>(null)
    const sliderRef = useRef(null)

    const minBuyInText = useRef<TextInput>(null)
    const maxBuyInText = useRef<TextInput>(null)
    const promoBalanceText = useRef<TextInput>(null)
    const promoBalanceTextErrorCase = useRef<TextInput>(null)
    const messageCode = useRef(0)
    const { personalInformation } = store.UserStore

    const setCountDown = useRef(value => {
      countDownRef.current && countDownRef.current.setNativeProps({ text: `${value}` })
      circularProgressRef.current && circularProgressRef.current.animate(100 * value / buyInData.reserveTimer, 500)
    }).current

    const setBuyInInput = useRef(value => {
      inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
    }).current

    const setMessageCode = useRef(value => {
      messageCode.current = value
    }).current

    const setSliderContent = useRef(value => {
      buyInData.sliderContent = `${value}`
    }).current

    const setReserveTimer = useRef(value => {
      if (value || value === 0) {
        buyInData.reserveTimer = value
      }
    }).current

    const setReserveSeatMessage = useRef(msg => {
      buyInData.reserveSeatActionMessage = `${msg}`
      reserveSeatMsgRef.current && reserveSeatMsgRef.current.setNativeProps({ text: `${msg}` })
    }).current

    const setIsLoading = useRef(loading => {
      if (loading) {
        loaderRef.current && loaderRef.current.setNativeProps({ animating: true })
        errorFalseRef.current.setNativeProps({ display: 'none' })
        errorTrueRef.current.setNativeProps({ display: 'none' })
        addCashButtonRef.current.setNativeProps({ display: 'none' })
        closeButtonRef.current.setNativeProps({ display: 'none' })
      } else {
        loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
        if (buyInData.reserveTimer) {
          errorFalseRef.current.setNativeProps({ display: 'flex' })
          errorTrueRef.current.setNativeProps({ display: 'none' })
          addCashButtonRef.current.setNativeProps({ display: 'none' })
          closeButtonRef.current.setNativeProps({ display: 'none' })
        } else {
          errorFalseRef.current.setNativeProps({ display: 'none' })
          errorTrueRef.current.setNativeProps({ display: 'flex' })
          if (messageCode.current === 101) {
            addCashButtonRef.current.setNativeProps({ display: 'flex' })
            closeButtonRef.current.setNativeProps({ display: 'none' })
            reserveSeatMsgRef.current.setNativeProps({ text: translate('pokerTable.buyInInsufficient') })
          } else if (messageCode.current === 102) {
            addCashButtonRef.current.setNativeProps({ display: 'none' })
            closeButtonRef.current.setNativeProps({ display: 'flex' })
            reserveSeatMsgRef.current.setNativeProps({ text: translate('pokerTable.buyInSeatReserved') })
          } else if (messageCode.current === 103) {
            addCashButtonRef.current.setNativeProps({ display: 'none' })
            closeButtonRef.current.setNativeProps({ display: 'flex' })
            reserveSeatMsgRef.current.setNativeProps({ text: translate('pokerTable.buyInTableLimitExceeded') })
          }
        }
      }
    }).current

    const setMinBuyInRef = useRef(value => {
      minBuyInText.current.setNativeProps({ text: `${value}` })
    }).current

    const setMaxBuyInRef = useRef(value => {
      maxBuyInText.current.setNativeProps({ text: `${value}` })
    }).current

    const setPromoBalanceText = useRef(value => {
      promoBalanceText.current.setNativeProps({ text: `${value}` })
      promoBalanceTextErrorCase.current.setNativeProps({ text: `${value}` })
    }).current

    const setBuyInData = useRef((minBuyIn: number, maxBuyIn: number) => {
      buyInData.minBuyIn = minBuyIn
      buyInData.maxBuyIn = maxBuyIn
      setSliderContent(maxBuyIn)
      sliderRef.current.setSliderRange(minBuyIn, maxBuyIn)
      sliderRef.current.setValue(maxBuyIn)
    }).current

    const setBalance = useRef((balance: number) => {
      balanceTextRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(balance)}` })
      balanceTextErrorRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(balance)}` })
    }).current

    const setSliderValue = useRef((value: number) => {
      if (inputRef.current && buyInData.sliderContent) {
        setSliderContent(value)
        inputRef.current.setNativeProps({ text: `${value}` })
      }
    }).current

    const changeText = (value: string | any | ((prevState: string) => string)) => {

      value = value.replace(/[^0-9]/g, '')
      value = value ? parseInt(value) : ''

      if (value !== '') {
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

    const validateBuyInAmount = () => {
      if (parseInt(buyInData.sliderContent) < buyInData.minBuyIn) {
        buyInData.sliderContent = String(buyInData.minBuyIn)
      } else if (parseInt(buyInData.sliderContent) > buyInData.maxBuyIn) {
        buyInData.sliderContent = String(buyInData.maxBuyIn)
      }

      setBuyInInput(buyInData.sliderContent)
      sliderRef.current && sliderRef.current.setValue(parseInt(buyInData.sliderContent))
    }

    const closeModal = async () => {
      loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
      onModalHide()
      if (buyInData.reserveTimer) {
        await unReserveSeat()
        setBuyInInput(buyInData.maxBuyIn)
        sliderRef.current && sliderRef.current.setValue(buyInData.maxBuyIn)
        setSliderContent(buyInData.maxBuyIn)
      }
    }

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
      buyInRef.current && buyInRef.current.hide()
    }

    const buyChips = () => {
      const params = { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } }
      navigation.navigate('CashierAddCash', params)
    }

    const onPressBuyIn = debounce(async () => {
      validateBuyInAmount()
      await joinGame(parseInt(buyInData.sliderContent), buyInData.itemsList[1].isActive)
    }, 500)

    const onPressAddCash = debounce(async () => {
      if (Device.isFree) {
        store.CashierStore.claimPracticeChips(screenId)
      } else {
        resetTimer()
        buyChips()
      }
    }, 300)

    const onPressAddCashError = debounce(async () => {
      hide()
      if (Device.isFree) {
        store.CashierStore.claimPracticeChips(screenId)
      } else {
        buyChips()
      }
    }, 300)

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
      setPromoBalanceText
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
        <TouchableOpacity style={styles.Container} activeOpacity={1} onPress={Keyboard.dismiss}>
          <ActivityIndicator ref={loaderRef}
            style={styles.LoaderContainer}
            color={colors.palette.grey99}
            size={'large'}
            animating={false} />
          <View style={styles.Header}>
            <View style={styles.Nodge} />
            <View style={styles.TitleContainer}>
              <CustomImage style={styles.Chips} source={images['image_chips']} />
              <Text style={styles.Title}>
                {`${gameSmallBlind}/${gameBigBlind} `}
                ({gameId ? GameVariants[gameId].toUpperCase() : ''})
              </Text>
            </View>
          </View>
          <View ref={errorFalseRef}>
            <View style={styles.ContentContainer}>
              <View style={styles.AddCashProgressContainer}>
                <View>
                  <View style={styles.BalanceContainer}>
                    <Text style={styles.Balance}>{translate('pokerTable.balance')}: </Text>
                    <TextInput
                      ref={balanceTextRef}
                      style={[styles.Balance, styles.FS17]}
                      editable={false}
                      pointerEvents={'none'}
                      underlineColorAndroid={null}
                    />
                  </View>
                  <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                    style={styles.AddCashButton}
                    onPress={onPressAddCashError}>
                    <Text style={styles.SmallText}>
                      {Device.isFree ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.H40}>
                  <CircularProgress
                    ref={circularProgressRef}
                    rotation={0}
                    size={40}
                    width={2}
                    fill={100}
                    prefill={100}
                    tintColor={colors.palette.blue06}
                    backgroundColor={colors.palette.black}
                  />
                  <TextInput
                    ref={countDownRef}
                    style={styles.ProgressNumber}
                    textAlignVertical={'center'}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                </View>
              </View>
              <Text style={styles.BuyInText}>{translate('pokerTable.buyIn')}</Text>
              <TextInput
                ref={inputRef}
                style={styles.BuyInInput}
                onChangeText={text => changeText(text)}
                onBlur={validateBuyInAmount}
                keyboardType={'number-pad'}
                maxLength={7}
                returnKeyType={'done'}
                underlineColorAndroid={null}
              />
              <View style={styles.SliderContainer}>
                <RangeSlider
                  ref={sliderRef}
                  horizontal={true}
                  type={'value'}
                  step={gameBigBlind || 1}
                  handleSize={20}
                  barWidth={10}
                  snapping={true}
                  activeColor={colors.palette.black27}
                  inActiveColor={colors.palette.yellow42}
                  value={+buyInData.sliderContent}
                  onValueChange={setSliderValue}
                  debounceDelay={0}
                />
              </View>
              <View style={styles.BuyInLabelContainer}>
                <TextInput ref={minBuyInText} style={styles.BuyInLabel} editable={false} underlineColorAndroid={null} />
                <TextInput ref={maxBuyInText} style={styles.BuyInLabel} editable={false} underlineColorAndroid={null} />
              </View>
              <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                style={styles.BuyInButton}
                onPress={onPressBuyIn}>
                <Text style={styles.BuyInButtonText}>{translate('pokerTable.buyIn')}</Text>
              </TouchableOpacity>
              <TextInput ref={promoBalanceText}
                style={styles.PromoBalanceText}
                editable={false}
                underlineColorAndroid={null} />
            </View>
          </View>
          <View ref={errorTrueRef} style={styles.BuyinErrorMessageContainer}>
            <View style={styles.ErrorBalanceContainer}>
              <Text style={styles.Balance}>{translate('pokerTable.balance')}: </Text>
              <TextInput
                ref={balanceTextErrorRef}
                style={[styles.Balance, styles.FS17]}
                editable={false}
                pointerEvents={'none'}
                underlineColorAndroid={null}
              />
            </View>
            <TextInput
              ref={reserveSeatMsgRef}
              style={styles.Message}
              editable={false}
              multiline={true}
              underlineColorAndroid={null}
            />
            <View style={styles.ErrorButtonContainer}>
              <View ref={addCashButtonRef}>
                <View style={styles.AddCashButtonContainer}>
                  <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                    onPress={onPressAddCash}
                    style={styles.AddCashErrorButton}>
                    <Text style={styles.AddCashButtonText}>
                      {Device.isFree ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                    </Text>
                  </TouchableOpacity>
                  {!Device.isFree && (
                    <TextInput ref={promoBalanceTextErrorCase}
                      style={styles.PromoBalanceText}
                      editable={false}
                      underlineColorAndroid={null} />
                  )}
                </View>
              </View>
              <View ref={closeButtonRef}>
                <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                  style={styles.CloseErrorButton}
                  onPress={hide}>
                  <Text style={styles.BuyInButtonText}>{translate('pokerTable.close')}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableOpacity>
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

  const resetTimer = useRef(() => {
    buyInModalRef.current && buyInModalRef.current.setCountDown(0)
    timer.current && clearInterval(timer.current)

    if (!buyInModalRef?.current) {
      Sentry.log(`Screen: poker-modal-buy-in, method: resetTimer, ref: buyInModalRef, refValue: ${buyInModalRef}`)
    }
    buyInModalRef.current && buyInModalRef.current.hide()
  }).current

  const [data, setData] = useState({
    gameBigBlind: null,
    gameSmallBlind: null,
    gameId: null,
    reservedSeatId: null
  })

  const vibrate = useCallback(() => {
    try {
      if (table.canVibrate && !store.isAppMinimized) {
        AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
      }
    } catch (err) {
      console.error('Cannot vibrate: ', err)
    }
  }, [store.isAppMinimized])

  const unReserveSeat = useRef(async () => {
    if (!joinGameInPressed.current) {
      table.unReserveSeat(currGameState.current.state.reservedSeatId)
      await table.c.reserveSeat(currGameState.current.state.reservedSeatId, false)
    }
  }).current

  const joinGame = useRef(async (buyIn: number, extraParam) => {
    joinGameInPressed.current = true

    if (buyIn < currGameState.current.state.gameMinBuyIn) {
      buyIn = currGameState.current.state.gameMinBuyIn
    } else if (buyIn > currGameState.current.state.gameMaxBuyIn) {
      buyIn = currGameState.current.state.gameMaxBuyIn
    }

    const isSuccess = await table.c.joinGame(currGameState.current.state.reservedSeatId, buyIn, extraParam)
    if (isSuccess) {
      let eventName
      if (Device.isFree) {
        eventName = currGameState.current.state.isTourney ? translate('trackingEventNames.freeTournamentSeatTaken') : translate('trackingEventNames.freeCashGameSeatTaken')
      } else {
        eventName = currGameState.current.state.isTourney ? translate('trackingEventNames.tournamentSeatTaken') : translate('trackingEventNames.cashGameSeatTaken')
      }
      trackCustomEventFB(eventName, store.AuthStore.userNickname, store.AuthStore.userId, {
        roomId: table.roomId,
        buyIn: buyIn,
      })
    }
    resetTimer()
  }).current

  const updateModalUI = useRef(data => {
    const { reserveSeatMessage = '', userStake, reserveSeatTimer, gameMinBuyIn, gameMaxBuyIn, messageCode } = data

    const roundedMinBuyIn = Math.ceil(gameMinBuyIn)
    const roundedMaxBuyIn = Math.floor(gameMaxBuyIn)
    buyInModalRef.current && buyInModalRef.current.setMessageCode(messageCode)

    if (userStake || userStake === 0) { buyInModalRef.current && buyInModalRef.current.setBalance(userStake) }

    buyInModalRef.current && buyInModalRef.current.setReserveSeatMessage(reserveSeatMessage || '')
    buyInModalRef.current && buyInModalRef.current.setReserveTimer(reserveSeatTimer)

    if (reserveSeatTimer) {
      buyInModalRef.current && buyInModalRef.current.setMinBuyInRef(roundedMinBuyIn)
      buyInModalRef.current && buyInModalRef.current.setMaxBuyInRef(roundedMaxBuyIn)
      buyInModalRef.current && buyInModalRef.current.setBuyInData(roundedMinBuyIn, roundedMaxBuyIn)
      buyInModalRef.current && buyInModalRef.current.setSliderContent(roundedMaxBuyIn)
      buyInModalRef.current && buyInModalRef.current.setBuyInInput(roundedMaxBuyIn)

      let count = reserveSeatTimer
      buyInModalRef.current && buyInModalRef.current.setCountDown(count)

      timer.current = setInterval(() => {
        if (count > 0) {
          buyInModalRef.current && buyInModalRef.current.setCountDown(count--)
        } else {
          resetTimer()
        }
      }, 1000)
    }

    buyInModalRef.current && buyInModalRef.current.setIsLoading(false)
  }).current

  const setBuyInData = (data) => {
    const { reserveSeatTimer, reserveSeatMessage, reservedSeatId } = data
    if ((reserveSeatTimer || reserveSeatMessage) && reservedSeatId >= 0) {
      vibrate()
      joinGameInPressed.current = false
      updateModalUI(data)
    } else {
      resetTimer()
      if (!buyInModalRef?.current) {
        Sentry.log(`Screen: poker-modal-buy-in, method: setBuyInData, ref: buyInModalRef, refValue: ${buyInModalRef}`)
      }
      buyInModalRef.current && buyInModalRef.current.hide()
    }
  }

  const show = async (gameState, seatId: number, autoOpen = false, tableIndex: { current: number }) => {
    gameState.setState(table.roomId, {
      isBuyInOpen: true
    })
    sharedComponents.tabs.current && sharedComponents.tabs.current.toggleTabTimer(tableIndex.current, true, 75)
    sharedComponents.tabs.current && sharedComponents.tabs.current.setTabTimer(tableIndex.current, '!')
    StatusBar.setHidden(false)
    currGameState.current = gameState
    buyInModalRef.current && buyInModalRef.current.setIsLoading(true)

    if (!buyInModalRef?.current) {
      Sentry.log(`Screen: poker-modal-buy-in, method: parent show, ref: buyInModalRef, refValue: ${buyInModalRef}`)
    }
    buyInModalRef.current && buyInModalRef.current.show()

    joinGameInPressed.current = false
    buyInModalRef.current && buyInModalRef.current.setReserveSeatMessage('')
    if (gameState.state?.isPrivateTable) {
      buyInModalRef.current && buyInModalRef.current.setPromoBalanceText(translate('tourney.promoBalanceNotAllowed'))
    } else {
      buyInModalRef.current && buyInModalRef.current.setPromoBalanceText('')
    }

    const {
      gameBigBlind,
      gameSmallBlind,
      gameId
    } = gameState.state

    setData({
      ...data,
      gameBigBlind,
      gameSmallBlind,
      gameId
    })

    if (!autoOpen && seatId >= 0) {
      const buyInData = await table.c.reserveSeat(seatId, true)
      if (buyInData) {
        setBuyInData(buyInData)
      }

    } else {
      setBuyInData(gameState.state)
    }
  }

  const hide = () => {
    resetTimer()
    currGameState.current.setState(table.roomId, {
      isBuyInOpen: false,
    })

    const tableIndex = store.PokerTables.openTables.findIndex(currTable => currTable === table)
    if (tableIndex >= 0) {
      sharedComponents.tabs.current && sharedComponents.tabs.current.toggleTabTimer(tableIndex, false, 75)
    }
    StatusBar.setHidden(true)
    Keyboard.dismiss()
    if (!buyInModalRef?.current) {
      Sentry.log(`Screen: poker-modal-buy-in, method: parent hide, ref: buyInModalRef, refValue: ${buyInModalRef}`)
    }
    buyInModalRef.current && buyInModalRef.current.hide()
  }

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
    />
  )
})
