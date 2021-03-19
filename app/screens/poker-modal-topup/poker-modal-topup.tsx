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
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { convertNumberToCommasKLC, images } from '@utils'
import { ActivityIndicator, Keyboard, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { CustomImage, RangeSlider, SwipeModal } from '@components'
import { styles } from './poker-modal-topup.styles'
import { translate } from '../../i18n'
import { colors } from '@theme'

const chips = images['image_chips']

interface PokerModalTopUpProps {
  overrideTopUp: () => void
  onPressTopUp: (arg) => void
  gameBigBlind: number
  gameSmallBlind: number
  gameId: number
}

const activeOpacity = 0.6

const PokerModalTopupComponent = memo(
  forwardRef((props: PokerModalTopUpProps, ref) => {
    const { overrideTopUp, onPressTopUp, gameBigBlind, gameSmallBlind, gameId } = props

    const store = useStores()
    const navigation = useNavigation()

    const topUpRef = useRef(null)
    const inputRef = useRef<TextInput>(null)
    const topUpMessageRef = useRef<TextInput>(null)
    const sliderRef = useRef(null)

    const loaderContainerRef = useRef<View>(null)
    const loaderRef = useRef<ActivityIndicator>(null)
    const errorTrueRef = useRef<View>(null)
    const errorFalseRef = useRef<View>(null)
    const errorStatusRef = useRef<View>(null)

    const minBuyInText = useRef<TextInput>(null)
    const maxBuyInText = useRef<TextInput>(null)
    const maxBuyInRef = useRef(null)

    const balanceTextRef = useRef<TextInput>(null)

    const topUpData = useRef({
      minBuyIn: 0,
      maxBuyIn: 0,
      isTopUpAllowed: false,
      sliderContent: '',
      topUpMessageStatus: 0,
    }).current

    const setTopUpAvailabilityMessage = useRef(msg => {
      topUpMessageRef.current.setNativeProps({ text: msg })
    }).current

    const setTopUpLoad = useRef(value => {
      topUpData.isTopUpAllowed = value
    }).current

    const setTopUpMessageStatus = useRef(status => {
      topUpData.topUpMessageStatus = status
    }).current

    const setMinBuyInRef = useRef(value => {
      minBuyInText.current.setNativeProps({ text: `${value}` })
    }).current

    const setMaxBuyInRef = useRef(value => {
      maxBuyInText.current.setNativeProps({ text: `${value}` })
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

    const setBuyInData = useRef((minBuyIn, maxBuyIn) => {
      topUpData.minBuyIn = minBuyIn
      topUpData.maxBuyIn = maxBuyIn
      sliderRef.current.setSliderRange(minBuyIn, maxBuyIn)
      sliderRef.current && sliderRef.current.setValue(maxBuyIn)
    }).current

    const setIsLoading = useRef(loading => {
      if (loading) {
        loaderContainerRef.current.setNativeProps({ display: 'flex' })
        loaderRef.current.setNativeProps({ animating: true })
        errorFalseRef.current.setNativeProps({ display: 'none' })
        errorTrueRef.current.setNativeProps({ display: 'none' })
        errorStatusRef.current.setNativeProps({ display: 'none' })
      } else {
        loaderContainerRef.current.setNativeProps({ display: 'none' })
        loaderRef.current.setNativeProps({ animating: false })
        if (topUpData.isTopUpAllowed) {
          errorFalseRef.current.setNativeProps({ display: 'flex' })
          errorTrueRef.current.setNativeProps({ display: 'none' })
          errorStatusRef.current.setNativeProps({ display: 'none' })
        } else {
          errorTrueRef.current.setNativeProps({ display: 'flex' })
          if (topUpData.topUpMessageStatus === 103) {
            errorStatusRef.current.setNativeProps({ display: 'flex' })
            errorFalseRef.current.setNativeProps({ display: 'none' })
          }
        }
      }
    }).current

    const hide = useRef(() => {
      topUpRef.current.hide()
      loaderRef.current.setNativeProps({ animating: false })
    }).current

    useImperativeHandle(ref, () => ({
      show: topUpRef.current.show,
      hide,
      setTopUpInput,
      setSliderContent,
      setIsLoading,
      setMinBuyInRef,
      setMaxBuyInRef,
      setBalance,
      setBuyInData,
      setTopUpAvailabilityMessage,
      setTopUpMessageStatus,
      setTopUpLoad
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

    const closeModal = () => {
      store.PokerTables.setShowTopup(false)
      Keyboard.dismiss()
      setTopUpInput(topUpData.maxBuyIn)
      sliderRef.current && sliderRef.current.setValue(topUpData.maxBuyIn)
      setSliderContent(topUpData.maxBuyIn)
    }

    // console.log('PokerModalTopUp render')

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
                    activeOpacity={0.3}
                    style={styles.AddCashButton}
                    onPress={() => {
                      store.PokerTables.showTopup && store.PokerTables.setShowTopup(false)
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
                    onPressTopUp(+topUpData.sliderContent) }
                  }
                >
                  <Text style={styles.TopUpButtonText}>Top-up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View ref={errorTrueRef} style={styles.AvailabilityMessageContainer}>
            <TextInput
              ref={topUpMessageRef}
              style={styles.AvailabilityMessage}
              editable={false}
              pointerEvents={'none'}
              multiline={true}
              underlineColorAndroid={null}
            />
            <View ref={errorStatusRef} style={styles.TopUpButtonsContainer}>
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
                  store.PokerTables.setShowTopup(false)
                }}
                style={[styles.TopUpButton, styles.ButtonWidth]}
              >
                <Text style={styles.TopUpButtonText}>Cancel</Text>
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

const PokerModalTopupInternal: Component = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const isVisible = store.PokerTables.showTopup.isVisible

  const [data, setData] = useState({
    gameBigBlind: null,
    gameSmallBlind: null,
    gameId: null
  })

  const topUpModalRef = useRef(null)
  const sliderContent = useRef<string>('0')
  const sliderRef = useRef(null)

  const updateModalUI = useCallback((data) => {
    const { isTopUpAllowed, userStake, gameMinBuyIn, gameMaxBuyIn, topUpAvailabilityMessage, topUpMessageStatus } = data

    const roundedMinBuyIn = Math.ceil(gameMinBuyIn)
    const roundedMaxBuyIn = Math.floor(gameMaxBuyIn)

    if (userStake || userStake === 0) {
      topUpModalRef.current.setBalance(userStake)
    }

    topUpModalRef.current.setTopUpAvailabilityMessage(topUpAvailabilityMessage)
    topUpModalRef.current.setTopUpMessageStatus(topUpMessageStatus)

    gameMinBuyIn && topUpModalRef.current.setMinBuyInRef(roundedMinBuyIn)
    gameMaxBuyIn && topUpModalRef.current.setMaxBuyInRef(roundedMaxBuyIn)
    gameMinBuyIn && gameMaxBuyIn && topUpModalRef.current.setBuyInData(roundedMinBuyIn, roundedMaxBuyIn)

    topUpModalRef.current.setTopUpLoad(isTopUpAllowed)

    if (isTopUpAllowed && gameMaxBuyIn) {
      sliderContent.current = `${roundedMaxBuyIn}`
      topUpModalRef.current.setTopUpInput(roundedMaxBuyIn)
      topUpModalRef.current.setSliderContent(roundedMaxBuyIn)
    }

    topUpModalRef.current.setIsLoading(false)
  }, [])

  const overrideTopUp = useRef(async () => {
    const table = store.PokerTables.activeTable
    const gameState = useGameState(table?.roomId)
    const data = await table.c.getUserTopUpAvailability(gameState.state.userSeatId, 1)
    if (data.success) {
      updateModalUI(data)
    }
  }).current

  const onPressTopUp = useRef(
    async topUpAmount => {
      const table = store.PokerTables.activeTable
      const gameState = useGameState(table?.roomId)
      gameState.setState(table.roomId, { isTopUpSuccess: false, isTopUpPending: true })
      await table.c.topUpUserChips(topUpAmount)
      store.PokerTables.setShowTopup(false)
    }).current

  useEffect(() => {
    (async () => {
      if (isVisible) {
        topUpModalRef.current.setIsLoading(true)
        topUpModalRef.current.show()

        const table = store.PokerTables.activeTable

        const gameState = useGameState(table?.roomId)
        const { gameBigBlind, gameSmallBlind, gameId, userSeatId } = gameState.state || { }

        setData({
          gameBigBlind,
          gameSmallBlind,
          gameId
        })

        const topUpData = await table.c.getUserTopUpAvailability(userSeatId, 0)
        if (topUpData.success) {
          topUpData && updateModalUI(topUpData)
        }
      } else {
        topUpModalRef.current.hide()
      }
    })()
  }, [isVisible])

  // console.log('PokerModalTopUp Wrapper render')

  return (
    <PokerModalTopupComponent
      ref={topUpModalRef}
      overrideTopUp={overrideTopUp}
      onPressTopUp={onPressTopUp}
      gameBigBlind={data.gameBigBlind}
      gameSmallBlind={data.gameSmallBlind}
      gameId={data.gameId}
    />
  )
})

export const PokerModalTopup = memo(PokerModalTopupInternal)
