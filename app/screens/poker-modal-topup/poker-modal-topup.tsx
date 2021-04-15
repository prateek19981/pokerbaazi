import React, {
  forwardRef,
  FunctionComponent as Component,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { convertNumberToCommasKLC, images } from '@utils'
import { ActivityIndicator, Keyboard, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { CustomImage, RangeSlider, SwipeModal } from '@components'
import { styles } from './poker-modal-topup.styles'
import { translate } from '../../i18n'
import { colors } from '@theme'
import { PokerModalTopupProps } from './poker-modal-topup.props'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'

const chips = images['image_chips']
const cashEmoji = images['image_cash_emoji']

interface PokerModalTopUpProps {
  overrideTopUp: () => void
  onTopUpPress: (arg) => void
  gameBigBlind: number
  gameSmallBlind: number
  gameId: number
}

enum ERROR_CODE {
  SUCCESS = 0,
  INSUFFICIENT_BALANCE = 101,
  MAXIMUM_BALANCE = 102,
  OVERRIDE = 103,
  NO_BALANCE = 104,
  NOT_AVAILABLE = 105
}

interface ToupDataRef {
  minBuyIn: number,
  maxBuyIn: number,
  isTopUpAllowed: boolean,
  sliderContent: string,
  override: boolean,
  errorCode: ERROR_CODE,
}

const activeOpacity = 0.6

const PokerModalTopupComponent = memo(
  forwardRef((props: PokerModalTopUpProps, ref) => {
    const { overrideTopUp, onTopUpPress, gameBigBlind, gameSmallBlind, gameId } = props

    const navigation = useNavigation()
    const store = useStores()

    const topUpRef = useRef(null)
    const inputRef = useRef<TextInput>(null)
    const topUpMessageRef = useRef<TextInput>(null)
    const sliderRef = useRef(null)

    const loaderContainerRef = useRef<View>(null)
    const loaderRef = useRef<ActivityIndicator>(null)
    const errorTrueRef = useRef<View>(null)
    const errorFalseRef = useRef<View>(null)
    const addCashButtonRef = useRef<View>(null)
    const overrideTopupRef = useRef<View>(null)
    const emoticonRef = useRef<View>(null)

    const minBuyInText = useRef<TextInput>(null)
    const maxBuyInText = useRef<TextInput>(null)
    const maxBuyInRef = useRef(null)

    const balanceTextRef = useRef<TextInput>(null)

    const topUpData = useRef<ToupDataRef>({
      minBuyIn: 0,
      maxBuyIn: 0,
      isTopUpAllowed: false,
      sliderContent: '',
      override: false,
      errorCode: 0,
    }).current

    const setBalance = useRef(balance => {
      balanceTextRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(balance)}` })
    }).current

    const setTopUpInput = useRef(value => {
      inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
    }).current

    const setSliderContent = useRef(value => {
      topUpData.sliderContent = `${value}`
    }).current

    const hide = useRef(() => {
      StatusBar.setHidden(true)
      topUpRef.current.hide()
      loaderRef.current.setNativeProps({ animating: false })
      Keyboard.dismiss()
    }).current

    const closeModal = () => {
      hide()
      setTopUpInput(topUpData.maxBuyIn)
      sliderRef.current && sliderRef.current.setValue(topUpData.maxBuyIn)
      setSliderContent(topUpData.maxBuyIn)
    }

    const setIsLoading = useRef(loading => {
      if (loading) {
        loaderContainerRef.current.setNativeProps({ display: 'flex' })
        loaderRef.current.setNativeProps({ animating: true })
        errorFalseRef.current.setNativeProps({ display: 'none' })
        errorTrueRef.current.setNativeProps({ display: 'none' })
        overrideTopupRef.current.setNativeProps({ display: 'none' })
      } else {
        loaderContainerRef.current.setNativeProps({ display: 'none' })
        loaderRef.current.setNativeProps({ animating: false })
        console.log('topUpData', topUpData)
        // 0 - Success - DONE
        // 101 - Your balance is less than minimum buying amount     - no emoticon - topUpMinBalance - add cash button
        // 102 - You are already sitting with the maximum buy in amount    - cash emoticon - topUpMaxBuyin
        // 103 - Your previous request will be cancelled. Do you want to continue?
        // 104 - Your balance is zero           - topUpInsufficentFunds - add cash
        // 105 - This feature will be available to you only after you take your seat - DONE

        if (topUpData.isTopUpAllowed) {
          errorFalseRef.current.setNativeProps({ display: 'flex' })
          errorTrueRef.current.setNativeProps({ display: 'none' })
          overrideTopupRef.current.setNativeProps({ display: 'none' })
        } else {
          if (topUpData.errorCode === 105) {
            closeModal()
            store.ToasterStore.addSnackbar(translate('tableErrorMessages.topUpNotSitting'), SnackbarStatus.REQUESTED, true, SnackbarDuration.MEDIUM)
          } else {
            errorTrueRef.current.setNativeProps({ display: 'flex' })
            errorFalseRef.current.setNativeProps({ display: 'none' })
            if (topUpData.errorCode === 101) {
              addCashButtonRef.current.setNativeProps({ display: 'flex' })
              emoticonRef.current.setNativeProps({ display: 'none' })
              overrideTopupRef.current.setNativeProps({ display: 'none' })
              topUpMessageRef.current.setNativeProps({ text: translate('tableErrorMessages.topUpMinBalance') })
            }
            else if (topUpData.errorCode === 104) {
              addCashButtonRef.current.setNativeProps({ display: 'flex' })
              emoticonRef.current.setNativeProps({ display: 'none' })
              overrideTopupRef.current.setNativeProps({ display: 'none' })
              topUpMessageRef.current.setNativeProps({ text: translate('tableErrorMessages.topUpInsufficentFunds') })
            }
            else if (topUpData.errorCode === 102) {
              addCashButtonRef.current.setNativeProps({ display: 'none' })
              emoticonRef.current.setNativeProps({ display: 'flex' })
              overrideTopupRef.current.setNativeProps({ display: 'none' })
              topUpMessageRef.current.setNativeProps({ text: translate('tableErrorMessages.topUpMaxBuyin') })
            }
            else if (topUpData.override) {
              addCashButtonRef.current.setNativeProps({ display: 'none' })
              emoticonRef.current.setNativeProps({ display: 'none' })
              overrideTopupRef.current.setNativeProps({ display: 'flex' })
              topUpMessageRef.current.setNativeProps({ text: translate('tableErrorMessages.topUpOverride') })
            }
          }
        }
      }
    }).current

    const setTopUpData = useRef((minBuyIn: number, maxBuyIn: number, isTopUpAllowed: boolean, override: boolean, topUpMessage: string, errorCode: number) => {
      minBuyInText.current.setNativeProps({ text: `${minBuyIn}` })
      maxBuyInText.current.setNativeProps({ text: `${maxBuyIn}` })

      topUpData.minBuyIn = minBuyIn
      topUpData.maxBuyIn = maxBuyIn
      sliderRef.current.setSliderRange(minBuyIn, maxBuyIn)
      sliderRef.current && sliderRef.current.setValue(maxBuyIn)
      topUpData.isTopUpAllowed = isTopUpAllowed
      topUpData.override = override
      topUpData.errorCode = errorCode

      topUpMessageRef.current && topUpMessageRef.current.setNativeProps({ text: topUpMessage })
    }).current

    useImperativeHandle(ref, () => ({
      show: topUpRef.current.show,
      hide,
      setTopUpInput,
      setSliderContent,
      setIsLoading,
      setBalance,
      setTopUpData,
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
        if (value > topUpData.maxBuyIn) {
          value = topUpData.maxBuyIn
        }
        if (value < topUpData.minBuyIn) {
          setSliderContent(topUpData.minBuyIn)
          sliderRef.current.setValue(topUpData.minBuyIn)
        } else {
          setSliderContent(value)
          sliderRef.current.setValue(value)
        }
      }

      setSliderValue(value)
    }

    // console.log('PokerModalTopUp Render')

    return (
      <SwipeModal
        tag={'PokerModalTopUp'}
        ref={topUpRef}
        onBackdropPress={closeModal}
        onModalHide={closeModal}
        showHeader={false}
        animationOffset={-500}
        containerStyle={styles.SwipeModalWrapper}
        avoidKeyboard={true}
        keyboardVerticalOffset={-100}
        enableSwipe={false}
      >
        <TouchableOpacity style={styles.Container} activeOpacity={1} onPress={() => { Keyboard.dismiss() }}>
          <View ref={errorFalseRef}>
            <View style={styles.Header}>
              <View style={styles.Nodge} />
              <View style={styles.TitleContainer}>
                <CustomImage style={styles.Chips} source={chips} />
                <Text style={styles.Title}>
                  {gameSmallBlind}/{gameBigBlind}
                  ({gameId ? translate(`gameVariants.variant-${gameId}`).toUpperCase() : ''})
                </Text>
              </View>
            </View>
            <View style={styles.ContentContainer}>
              <View style={styles.AddCashBalanceContainer}>
                <View style={styles.BalanceContainer}>
                  <Text style={styles.Balance}>Balance : </Text>
                  <TextInput
                    ref={balanceTextRef}
                    style={[styles.Balance, styles.fs17]}
                    editable={false}
                    pointerEvents={'none'}
                    underlineColorAndroid={null}
                  />
                </View>
                <View style={styles.AddCashContainer}>
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    style={styles.AddCashButton}
                    onPress={() => {
                      closeModal()
                      navigation.navigate('HomeNavigator', { screen: 'CashierAddCash', params: { goBackRoute: 'PokerTableMain' } })
                    }}
                  >
                    <Text style={styles.SmallText}>ADD CASH</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.TopUpContainer}>
                <Text style={styles.TopUpText}>Top-up to</Text>
                <TextInput
                  ref={inputRef}
                  style={styles.TopUpInput}
                  onChangeText={text => changeText(text)}
                  keyboardType="number-pad"
                  maxLength={5}
                  returnKeyType={'done'}
                  underlineColorAndroid={null}
                />
              </View>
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
                  value={+topUpData.sliderContent}
                  onValueChange={setSliderValue}
                  debounceDelay={0}
                />
                <View style={styles.BuyInLabelContainer}>
                  <TextInput ref={minBuyInText} style={styles.BuyInLabel} editable={false} pointerEvents={'none'} underlineColorAndroid={null}/>
                  <TextInput ref={maxBuyInText} style={styles.BuyInLabel} editable={false} pointerEvents={'none'} underlineColorAndroid={null}/>
                </View>
              </View>

              <View style={styles.TopUpButtonContainer}>
                <TouchableOpacity
                  activeOpacity={activeOpacity}
                  style={styles.TopUpButton}
                  onPress={() => {
                    validateTopUpAmount()
                    onTopUpPress(+topUpData.sliderContent) }
                  }
                >
                  <Text style={styles.TopUpButtonText}>Top-up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View ref={errorTrueRef} style={styles.TopupErrorMessageContainer}>
            <View style={styles.Header}>
              <View style={styles.Nodge} />
              <View style={styles.TitleContainer}>
                <CustomImage style={styles.Chips} source={chips} />
                <Text style={styles.Title}>
                  {gameSmallBlind}/{gameBigBlind}
                  ({gameId ? translate(`gameVariants.variant-${gameId}`).toUpperCase() : ''})
                </Text>
              </View>
            </View>
            <View style={styles.ContentContainer}>
              <View style={styles.AddCashBalanceContainer}>
                <View style={styles.BalanceContainer}>
                  <Text style={styles.Balance}>Balance : </Text>
                  <TextInput
                    ref={balanceTextRef}
                    style={[styles.Balance, styles.fs17]}
                    editable={false}
                    pointerEvents={'none'}
                    underlineColorAndroid={null}
                  />
                </View>
              </View>
              <View ref={emoticonRef} style={styles.TopUpButtonsContainer}>
                <CustomImage
                  style={styles.CashEmoji} source={cashEmoji}
                />
              </View>
              <TextInput
                ref={topUpMessageRef}
                style={styles.AvailabilityMessage}
                editable={false}
                pointerEvents={'none'}
                multiline={true}
                underlineColorAndroid={null}
              />
            </View>
            <View ref={overrideTopupRef} style={styles.TopUpButtonsContainer}>
              <TouchableOpacity
                activeOpacity={activeOpacity}
                onPress={overrideTopUp}
                style={[styles.TopUpButton, styles.ButtonWidth]}
              >
                <Text style={styles.TopUpButtonText}>Top-up</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={activeOpacity}
                onPress={() => {
                  closeModal()
                }}
                style={[styles.TopUpButton, styles.ButtonWidth]}
              >
                <Text style={styles.TopUpButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
            <View ref={addCashButtonRef} style={styles.TopUpButtonsContainer}>
              <TouchableOpacity
                activeOpacity={activeOpacity}
                onPress={() => {
                  closeModal()
                  navigation.navigate('HomeNavigator', { screen: 'CashierAddCash', params: { goBackRoute: 'PokerTableMain' } })
                }}
                style={styles.AddCashErrorButton}
              >
                <Text style={styles.TopUpButtonText}>ADD CASH</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View ref={loaderContainerRef} style={styles.LoaderContainer}>
            <ActivityIndicator ref={loaderRef} color={colors.palette.grey99} size={'large'} />
          </View>
        </TouchableOpacity>
      </SwipeModal>
    )
  })
)

export const PokerModalTopup = forwardRef((props: PokerModalTopupProps, ref) => {
  const navigation = useNavigation()
  const store = useStores()

  const [data, setData] = useState({
    gameBigBlind: null,
    gameSmallBlind: null,
    gameId: null
  })

  const topUpModalRef = useRef(null)
  const sliderContent = useRef<string>('0')
  const sliderRef = useRef(null)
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

    gameMinBuyIn && gameMaxBuyIn && topUpModalRef.current.setTopUpData(_gameMinBuyIn,
      _gameMaxBuyIn,
      isTopUpAllowed,
      override,
      topUpAvailabilityMessage,
      errorCode
    )

    if (isTopUpAllowed && _gameMaxBuyIn) {
      sliderContent.current = `${_gameMaxBuyIn}`
      topUpModalRef.current.setTopUpInput(_gameMaxBuyIn)
      topUpModalRef.current.setSliderContent(_gameMaxBuyIn)
    }

    topUpModalRef.current.setIsLoading(false)
  }, [])

  const overrideTopUp = useRef(async () => {
    const table = store.PokerTables.activeTable
    const data = await table.c.getUserTopUpAvailability(currGameState.current.state.userSeatId, 1)
    if (data.success) {
      updateModalUI(data)
    }
  }).current

  const onTopUpPress = useRef(async topUpAmount => {
    const table = store.PokerTables.activeTable
    currGameState.current.setState(table.roomId, { isTopUpSuccess: false, isTopUpPending: true })
    await table.c.topUpUserChips(topUpAmount)
    topUpModalRef.current.hide()
  }).current

  const show = async (gameState) => {
    StatusBar.setHidden(false)
    topUpModalRef.current.setIsLoading(true)
    topUpModalRef.current.show()

    currGameState.current = gameState
    const { gameBigBlind, gameSmallBlind, gameId, userSeatId } = gameState.state || { }

    setData({
      gameBigBlind,
      gameSmallBlind,
      gameId
    })

    const table = store.PokerTables.activeTable
    const topUpData = await table.c.getUserTopUpAvailability(userSeatId, 0)
    if (topUpData.success) {
      topUpData && updateModalUI(topUpData)
    }
  }

  const hide = () => {
    topUpModalRef.current && topUpModalRef.current.hide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  // console.log('PokerModalTopUp Wrapper Render')

  return (
    <PokerModalTopupComponent
      ref={topUpModalRef}
      overrideTopUp={overrideTopUp}
      onTopUpPress={onTopUpPress}
      gameBigBlind={data.gameBigBlind}
      gameSmallBlind={data.gameSmallBlind}
      gameId={data.gameId}
    />
  )
})
