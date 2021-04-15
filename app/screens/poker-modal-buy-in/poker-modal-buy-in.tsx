import React, {
  forwardRef,
  FunctionComponent as Component,
  memo,
  useCallback,
  useEffect, useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import * as Haptics from 'expo-haptics'
import { convertNumberToCommasKLC, images } from '@utils'
import { PokerModalBuyInComponentProps, PokerModalBuyInProps } from './poker-modal-buy-in.props'
import { useNavigation } from '@react-navigation/native'
import { ActivityIndicator, Keyboard, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { AnimatedCircularProgress } from "react-native-circular-progress"
import { CustomImage, CustomImageRef, RangeSlider, SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import { styles } from './poker-modal-buy-in.styles'
import { translate } from '../../i18n'
import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'
import { Sentry } from '@services'

const chips = images['image_chips']
const checkboxIcon = images['image_checkbox_icon']
const items = [{ name: 'Auto Top-up', isActive: false }, { name: 'Auto Re-buy', isActive: false }]

const PokerModalBuyInComponent = memo(
  forwardRef((props: PokerModalBuyInComponentProps, ref) => {
    const { resetTimer, unReserveSeat, joinGame, gameBigBlind, gameSmallBlind, gameId, onModalHide } = props
    const store = useStores()
    const navigation = useNavigation()

    const buyInData = useRef({
      minBuyIn: 0,
      maxBuyIn: 0,
      sliderContent: '0',
      reserveSeatActionMessage: '',
      reserveTimer: 0,
      itemsList: items,
    }).current

    const loaderRef = useRef<View>(null)
    const circularProgressRef = useRef<AnimatedCircularProgress>(null)
    const errorTrueRef = useRef<View>(null)
    const errorFalseRef = useRef<View>(null)

    const buyInRef = useRef(null)

    const countDownRef = useRef<TextInput>(null)
    const inputRef = useRef<TextInput>(null)
    const reserveSeatMsgRef = useRef<TextInput>(null)
    const balanceTextRef = useRef<TextInput>(null)
    const balanceTextErrorRef = useRef<TextInput>(null)

    const sliderRef = useRef(null)

    const minBuyInText = useRef<TextInput>(null)
    const maxBuyInText = useRef<TextInput>(null)

    const cardViewRef = useRef<Array<TouchableOpacity>>([]).current
    const checkBoxRef = useRef<Array<CustomImageRef>>([]).current

    const setCountDown = useRef(value => {
      countDownRef.current && countDownRef.current.setNativeProps({ text: `${value}` })
      circularProgressRef.current && circularProgressRef.current.animate(100 * value / buyInData.reserveTimer, 500)
    }).current

    const setBuyInInput = useRef(value => {
      inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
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
      reserveSeatMsgRef.current.setNativeProps({ text: `${msg}` })
    }).current

    const setIsLoading = useRef(loading => {
      if (loading) {
        loaderRef.current.setNativeProps({ animating: true })
        errorFalseRef.current.setNativeProps({ display: 'none' })
        errorTrueRef.current.setNativeProps({ display: 'none' })
      } else {
        loaderRef.current.setNativeProps({ animating: false })
        if (buyInData.reserveTimer) {
          errorFalseRef.current.setNativeProps({ display: 'flex' })
          errorTrueRef.current.setNativeProps({ display: 'none' })
        } else {
          errorFalseRef.current.setNativeProps({ display: 'none' })
          errorTrueRef.current.setNativeProps({ display: 'flex' })
        }
      }
    }).current

    const setMinBuyInRef = useRef(value => {
      minBuyInText.current.setNativeProps({ text: `${value}` })
    }).current

    const setMaxBuyInRef = useRef(value => {
      maxBuyInText.current.setNativeProps({ text: `${value}` })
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

    const updateActiveItems = (index) => {
      const copyList = [...buyInData.itemsList]
      copyList[index].isActive = !buyInData.itemsList[index].isActive

      const tintColor = copyList[index].isActive ? colors.palette.blue : colors.palette.grey57
      const borderColor = copyList[index].isActive ? colors.palette.blue06 : colors.palette.black24
      const backgroundColor = copyList[index].isActive ? colors.palette.blue48 : colors.palette.black24

      cardViewRef[index] && cardViewRef[index].setNativeProps({ style: { borderColor, backgroundColor } })
      checkBoxRef[index] && checkBoxRef[index].setNativeProps({ style: { tintColor } })

      buyInData.itemsList = copyList
    }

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

    const onPressBuyIn = async () => {
      validateBuyInAmount()
      await joinGame(parseInt(buyInData.sliderContent), buyInData.itemsList[1].isActive)
    }

    const closeModal = async () => {
      loaderRef.current.setNativeProps({ animating: false })
      onModalHide()
      if (buyInData.reserveTimer) {
        await unReserveSeat()
        setBuyInInput(buyInData.maxBuyIn)
        sliderRef.current && sliderRef.current.setValue(buyInData.maxBuyIn)
        setSliderContent(buyInData.maxBuyIn)
      }
    }

    useImperativeHandle(ref, () => ({
      show: buyInRef.current.show,
      hide: buyInRef.current.hide,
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
    }))

    // console.log('PokerModalBuyIn Render')

    return (
      <SwipeModal
        tag={'PokerModalBuyIn'}
        ref={buyInRef}
        onBackdropPress={closeModal}
        onModalHide={closeModal}
        showHeader={false}
        animationOffset={-500}
        containerStyle={styles.Modal}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
      >
        <TouchableOpacity style={styles.Container} activeOpacity={1} onPress={() => { Keyboard.dismiss() }}>
          <ActivityIndicator ref={loaderRef} style={styles.LoaderContainer} color={colors.palette.grey99} size={'large'} animating={false} />

          <View ref={errorFalseRef}>
            <View style={styles.Header}>
              <View style={styles.Nodge} />
              <View style={styles.TitleContainer}>
                <CustomImage style={styles.Chips} source={chips} />
                <Text style={styles.Title}>
                  {`${gameSmallBlind}/${gameBigBlind} `}
                  ({gameId ? translate(`gameVariants.variant-${gameId}`).toUpperCase() : ''})
                </Text>
              </View>
            </View>
            <View style={styles.ContentContainer}>
              <View style={styles.AddCashProgressContainer}>
                <View>
                  <View style={styles.BalanceContainer}>
                    <Text style={styles.Balance}>Balance: </Text>
                    <TextInput
                      ref={balanceTextRef}
                      style={[styles.Balance, styles.FS17]}
                      editable={false}
                      pointerEvents={'none'}
                      underlineColorAndroid={null}
                    />
                  </View>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    style={styles.AddCashButton}
                    onPress={() => {
                      resetTimer()
                      navigation.navigate('HomeNavigator', { screen: 'CashierAddCash', params: { goBackRoute: 'PokerTableMain' } })
                    }}
                  >
                    <Text style={styles.SmallText}>ADD CASH</Text>
                  </TouchableOpacity>
                </View>
                <View style={{ height: 40 }}>
                  <AnimatedCircularProgress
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
              <Text style={styles.BuyInText}>Buy-in</Text>
              <TextInput
                ref={inputRef}
                style={styles.BuyInInput}
                onChangeText={text => changeText(text)}
                onBlur={validateBuyInAmount}
                keyboardType={'number-pad'}
                maxLength={5}
                returnKeyType={'done'}
                underlineColorAndroid={null}
              />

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
                containerStyle={styles.Slider}
              />
              <View style={styles.BuyInLabelContainer}>
                <TextInput ref={minBuyInText} style={styles.BuyInLabel} editable={false} underlineColorAndroid={null}/>
                <TextInput ref={maxBuyInText} style={styles.BuyInLabel} editable={false} underlineColorAndroid={null}/>
              </View>
              {/* <View style={styles.AutoButtonContainer}> */}
              {/*  {buyInData.itemsList.map((item, index) => { */}
              {/*    return ( */}
              {/*      <TouchableOpacity */}
              {/*        ref={ref => { cardViewRef[index] = ref }} */}
              {/*        onPress={() => updateActiveItems(index)} */}
              {/*        key={`item-${index}`} */}
              {/*        style={[ */}
              {/*          styles.AutoButton, */}
              {/*          item.isActive ? styles.BorderColorActive : styles.BorderColorInActive, */}
              {/*          item.isActive ? styles.BGActiveColor : styles.BGInActiveColor */}
              {/*        ]} */}
              {/*      > */}
              {/*        <CustomImage */}
              {/*          ref={ref => { checkBoxRef[index] = ref }} */}
              {/*          style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage} */}
              {/*          source={checkboxIcon} */}
              {/*        /> */}
              {/*        <Text style={styles.AutoButtonLabel}>{item.name}</Text> */}
              {/*        <Icon name={'info-icon-big'} color={colors.palette.white} size={20} style={styles.InfoIcon}/> */}
              {/*      </TouchableOpacity> */}
              {/*    ) */}
              {/*  })} */}
              {/* </View> */}
              <TouchableOpacity activeOpacity={0.6} style={styles.BuyInButton} onPress={onPressBuyIn}>
                <Text style={styles.BuyInButtonText}>Buy-in</Text>
              </TouchableOpacity>

            </View>
          </View>
          <View ref={errorTrueRef}>
            <View style={styles.Header}>
              <View style={styles.Nodge} />
              <View style={styles.TitleContainer}>
                <CustomImage style={styles.Chips} source={chips} />
                <Text style={styles.Title}>
                  {`${gameSmallBlind}/${gameBigBlind} `}
                  ({gameId ? translate(`gameVariants.variant-${gameId}`).toUpperCase() : ''})
                </Text>
              </View>
            </View>
            <View style={styles.ContentContainer}>
              <View style={styles.AddCashProgressContainer}>
                <View>
                  <View style={styles.BalanceContainer}>
                    <Text style={styles.Balance}>Balance: </Text>
                    <TextInput
                      ref={balanceTextErrorRef}
                      style={[styles.Balance, styles.FS17]}
                      editable={false}
                      pointerEvents={'none'}
                      underlineColorAndroid={null}
                    />
                    <TouchableOpacity
                      activeOpacity={0.6}
                      style={styles.AddCashButtonError}
                      onPress={() => {
                        resetTimer()
                        navigation.navigate('HomeNavigator', { screen: 'CashierAddCash', params: { goBackRoute: 'PokerTableMain' } })
                      }}
                    >
                      <Text style={styles.SmallText}>ADD CASH</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
              <TextInput
                ref={reserveSeatMsgRef}
                style={styles.Message}
                editable={false}
                multiline={true}
                underlineColorAndroid={null}
              />
              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.BuyInButton}
                onPress={() => { buyInRef.current.hide() } }
              >
                <Text style={styles.BuyInButtonText}>Close</Text>
              </TouchableOpacity>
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
    buyInModalRef.current.setCountDown(0)
    timer.current && clearInterval(timer.current)
    buyInModalRef.current.hide()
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
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
      }
    } catch (err) {
      Sentry.log(`Cannot vibrate: ${JSON.stringify({ err })}`)
      console.error('Cannot vibrate: ', err)
    }
  }, [store.isAppMinimized])

  const unReserveSeat = useRef(async () => {
    if (!joinGameInPressed.current) {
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

    await table.c.joinGame(currGameState.current.state.reservedSeatId, buyIn, extraParam)
    resetTimer()
  }).current

  const updateModalUI = useRef(data => {
    const { reserveSeatMessage = '', userStake, reserveSeatTimer, gameMinBuyIn, gameMaxBuyIn, reservedSeatId } = data
    const roundedMinBuyIn = Math.ceil(gameMinBuyIn)
    const roundedMaxBuyIn = Math.floor(gameMaxBuyIn)
    if (userStake || userStake === 0) { buyInModalRef.current.setBalance(userStake) }

    buyInModalRef.current.setReserveSeatMessage(reserveSeatMessage || '')
    buyInModalRef.current.setReserveTimer(reserveSeatTimer)

    if (reserveSeatTimer) {
      buyInModalRef.current.setMinBuyInRef(roundedMinBuyIn)
      buyInModalRef.current.setMaxBuyInRef(roundedMaxBuyIn)
      buyInModalRef.current.setBuyInData(roundedMinBuyIn, roundedMaxBuyIn)
      buyInModalRef.current.setSliderContent(roundedMaxBuyIn)
      buyInModalRef.current.setBuyInInput(roundedMaxBuyIn)

      let count = reserveSeatTimer
      buyInModalRef.current.setCountDown(count)

      timer.current = setInterval(() => {
        if (count > 0) { buyInModalRef.current.setCountDown(count--) }
        else { resetTimer() }
      }, 1000)
    }

    buyInModalRef.current.setIsLoading(false)
  }).current

  const setBuyInData = (data) => {
    const { reserveSeatTimer, reserveSeatMessage, reservedSeatId } = data
    if ((reserveSeatTimer || reserveSeatMessage) && reservedSeatId >= 0) {
      vibrate()
      joinGameInPressed.current = false
      updateModalUI(data)
    } else {
      resetTimer()
      buyInModalRef.current.hide()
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
    buyInModalRef.current.setIsLoading(true)
    buyInModalRef.current.show()

    joinGameInPressed.current = false
    buyInModalRef.current.setReserveSeatMessage('')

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
      isBuyInOpen: false
    })

    const tableIndex = store.PokerTables.openTables.findIndex(currTable => currTable === table)
    if (tableIndex >= 0) {
      sharedComponents.tabs.current && sharedComponents.tabs.current.toggleTabTimer(tableIndex, false, 75)
    }
    StatusBar.setHidden(true)
    Keyboard.dismiss()
    buyInModalRef.current.hide()
  }

  useEffect(() => {
    return () => resetTimer()
  }, [])

  useImperativeHandle(ref, () => ({ show, hide }))

  // console.log('PokerModalBuyIn Wrapper Render')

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
