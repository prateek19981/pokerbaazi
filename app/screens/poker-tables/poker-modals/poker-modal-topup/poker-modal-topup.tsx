import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, StatusBar, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { ButtonType, CustomImage, CustomPressable, CustomText, CustomTextInput, RangeSlider, SliderType, SwipeModal } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC, Device, EVENT_INITIATIONS, images } from '@utils'
import { translate } from '@translate'
import { colors } from '@theme'
import { GameVariants, SnackbarStatus, ToasterPriority } from '@constants'

import { PokerModalTopupProps } from './poker-modal-topup.props'
import { styles } from './poker-modal-topup.styles'
import { PokerGameUtils } from '../../poker-table-main/utils'

interface PokerModalTopUpProps {
  overrideTopUp: () => void
  onTopUpPress: (arg) => void
  gameBigBlind: number
  gameSmallBlind: number
  gameId: number
  isPracticeGame?: boolean
}

enum ERROR_CODE {
  SUCCESS = 0,
  INSUFFICIENT_BALANCE = 101,
  MAXIMUM_BALANCE = 102,
  OVERRIDE = 103,
  NO_BALANCE = 104,
  NOT_AVAILABLE = 105
}

interface TopupDataRef {
  minBuyIn: number
  maxBuyIn: number
  isTopUpAllowed: boolean
  sliderContent: string
  override: boolean
  errorCode: ERROR_CODE
}

const PokerModalTopupComponent = memo(
  forwardRef((props: PokerModalTopUpProps, ref) => {
    const { overrideTopUp, onTopUpPress, gameBigBlind, gameSmallBlind, gameId, isPracticeGame } = props
    const addCashButtonWidth = isPracticeGame ? 110 : 85

    const navigation = useNavigation()
    const store = useStores()

    const topUpRef = useRef(null)
    const inputRef = useRef(null)
    const topUpMessageRef = useRef(null)
    const sliderRef = useRef(null)

    const loaderContainerRef = useRef<View>(null)
    const loaderRef = useRef<ActivityIndicator>(null)
    const errorTrueRef = useRef<View>(null)
    const errorFalseRef = useRef<View>(null)
    const addCashButtonRef = useRef<View>(null)
    const overrideTopupRef = useRef<View>(null)
    const emoticonRef = useRef<View>(null)
    const minBuyInText = useRef(null)
    const maxBuyInText = useRef(null)
    const promoBalanceText = useRef(null)
    const promoBalanceTextErrorCase = useRef(null)
    const balanceTextRef = useRef(null)
    const balanceContainerRef = useRef<View>(null)

    const [sliderWidth, setSliderWidth] = useState<number>(0)
    const [showRangeSlider, setShowRangeSlider] = useState<boolean>(false)
    const topUpData = useRef<TopupDataRef>({
      minBuyIn: 0,
      maxBuyIn: 0,
      isTopUpAllowed: false,
      sliderContent: '',
      override: false,
      errorCode: 0,
    }).current

    const setPromoBalanceText = useRef((value) => {
      promoBalanceText.current?.setNativeProps({ text: `${value}` })
      promoBalanceTextErrorCase.current?.setNativeProps({ text: `${value}` })
    }).current

    const setBalance = useRef((balance) => {
      if (balance) {
        balanceContainerRef.current && balanceContainerRef.current.setNativeProps({ display: 'flex' })
        balanceTextRef.current?.setNativeProps({ text: `${convertNumberToCommasKLC(balance)}` })
      } else {
        balanceContainerRef.current && balanceContainerRef.current.setNativeProps({ display: 'none' })
      }
    }).current

    const setTopUpInput = useRef((value) => {
      inputRef.current?.setNativeProps({ text: `${value}` })
    }).current

    const setSliderContent = useRef((value) => {
      topUpData.sliderContent = `${value}`
    }).current

    const hide = useRef(() => {
      StatusBar.setHidden(true)
      topUpRef.current?.hide()
      loaderRef.current?.setNativeProps({ animating: false })
      Keyboard.dismiss()
    }).current

    const closeModal = () => {
      hide()
      setTopUpInput(topUpData.maxBuyIn)
      sliderRef.current && sliderRef.current.setValue(topUpData.maxBuyIn)
      setSliderContent(topUpData.maxBuyIn)
      setShowRangeSlider(false)
    }

    const setIsLoading = useRef((loading) => {
      if (loading) {
        loaderContainerRef.current?.setNativeProps({ display: 'flex' })
        loaderRef.current?.setNativeProps({ animating: true })
        errorFalseRef.current?.setNativeProps({ display: 'none' })
        errorTrueRef.current?.setNativeProps({ display: 'none' })
        addCashButtonRef.current?.setNativeProps({ display: 'none' })
        emoticonRef.current?.setNativeProps({ display: 'none' })
        overrideTopupRef.current?.setNativeProps({ display: 'none' })
      } else {
        loaderContainerRef.current?.setNativeProps({ display: 'none' })
        loaderRef.current?.setNativeProps({ animating: false })

        if (topUpData.isTopUpAllowed) {
          errorFalseRef.current?.setNativeProps({ display: 'flex' })
          errorTrueRef.current?.setNativeProps({ display: 'none' })
          addCashButtonRef.current?.setNativeProps({ display: 'none' })
          emoticonRef.current?.setNativeProps({ display: 'none' })
          overrideTopupRef.current?.setNativeProps({ display: 'none' })
        } else {
          if (topUpData.errorCode === 105) {
            closeModal()
            store.ToasterStore.showSnackbar(
              { status: SnackbarStatus.REQUESTED, error: 'pokerTable.topUpNotSitting' },
              { priority: ToasterPriority.HIGH },
            )
          } else {
            errorTrueRef.current?.setNativeProps({ display: 'flex' })
            errorFalseRef.current?.setNativeProps({ display: 'none' })
            if (topUpData.errorCode === 101) {
              addCashButtonRef.current?.setNativeProps({ display: 'flex' })
              emoticonRef.current?.setNativeProps({ display: 'none' })
              overrideTopupRef.current?.setNativeProps({ display: 'none' })
              topUpMessageRef.current?.setNativeProps({ text: translate('pokerTable.topUpMinBalance').replace('__MINBUYIN__', topUpData.minBuyIn.toString()) })
            } else if (topUpData.errorCode === 104) {
              addCashButtonRef.current?.setNativeProps({ display: 'flex' })
              emoticonRef.current?.setNativeProps({ display: 'none' })
              overrideTopupRef.current?.setNativeProps({ display: 'none' })
              topUpMessageRef.current?.setNativeProps({ text: translate('pokerTable.topUpInsufficientFunds') })
            } else if (topUpData.errorCode === 102) {
              addCashButtonRef.current?.setNativeProps({ display: 'none' })
              emoticonRef.current?.setNativeProps({ display: 'flex' })
              overrideTopupRef.current?.setNativeProps({ display: 'none' })
              topUpMessageRef.current?.setNativeProps({ text: translate('pokerTable.topUpMaxBuyIn') })
            } else if (topUpData.override) {
              addCashButtonRef.current?.setNativeProps({ display: 'none' })
              emoticonRef.current?.setNativeProps({ display: 'none' })
              overrideTopupRef.current?.setNativeProps({ display: 'flex' })
              topUpMessageRef.current?.setNativeProps({ text: translate('pokerTable.topUpOverride') })
            }
          }
        }
      }
    }).current

    const setTopUpData = useRef(
      (minBuyIn: number, maxBuyIn: number, isTopUpAllowed: boolean, override: boolean, topUpMessage: string, errorCode: number) => {
        minBuyInText.current?.setNativeProps({ text: `${minBuyIn}` })
        maxBuyInText.current?.setNativeProps({ text: `${maxBuyIn}` })

        topUpData.minBuyIn = minBuyIn
        topUpData.maxBuyIn = maxBuyIn
        topUpData.sliderContent = `${maxBuyIn}`
        sliderRef.current && sliderRef.current.setValue(maxBuyIn)
        setShowRangeSlider(true)
        topUpData.isTopUpAllowed = isTopUpAllowed
        topUpData.override = override
        topUpData.errorCode = errorCode

        topUpMessageRef.current && topUpMessageRef.current.setNativeProps({ text: topUpMessage })
      },
    ).current

    const show = () => {
      topUpRef?.current && topUpRef.current.show()
    }

    useImperativeHandle(ref, () => ({
      show,
      hide,
      setTopUpInput,
      setSliderContent,
      setIsLoading,
      setBalance,
      setTopUpData,
      setPromoBalanceText,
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
        setSliderContent(value)
        sliderRef.current.setValue(value)
      }

      setSliderValue(value)
    }

    const goToAddCash = () => {
      closeModal()
      if (isPracticeGame) {
        store.CashierStore.claimPracticeChips()
      } else {
        PokerGameUtils.handleAddCash(navigation, store, EVENT_INITIATIONS.TOP_UP_MODAL)
      }
    }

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
        modalStyle={styles.ModalStyle}
        keyboardVerticalOffset={-100}
        enableSwipe={false}
      >
        <CustomPressable
          animated={false}
          style={styles.Container}
          onPress={() => {
            Keyboard.dismiss()
          }}
        >
          <View style={styles.Header}>
            <View style={styles.Bar} />
            <View style={styles.TitleContainer}>
              <CustomImage style={styles.Chips} source={images['image_chips']} />
              <CustomText style={styles.Title}>
                {gameSmallBlind}/{gameBigBlind}({gameId ? GameVariants[gameId].toUpperCase() : ''})
              </CustomText>
            </View>
          </View>
          <View style={styles.AddCashBalanceContainer} ref={balanceContainerRef}>
            <View style={styles.BalanceContainer}>
              <CustomText style={styles.Balance}>Balance: </CustomText>
              <CustomTextInput
                ref={balanceTextRef}
                style={styles.Balance}
                editable={false}
                pointerEvents={'none'}
                underlineColorAndroid={null}
              />
            </View>
            <View style={styles.AddCashContainer}>
              <CustomPressable useRn={true} style={[styles.AddCashButton, { width: addCashButtonWidth }]} onPress={goToAddCash}>
                <CustomText style={styles.SmallText}>
                  {isPracticeGame ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                </CustomText>
              </CustomPressable>
            </View>
          </View>
          <View ref={errorFalseRef}>
            <View style={styles.ContentContainer}>
              <View style={styles.TopUpContainer}>
                <CustomText style={styles.TopUpText}>Top-up to</CustomText>
                <CustomTextInput
                  ref={inputRef}
                  style={styles.TopUpInput}
                  onChangeText={(text) => changeText(text)}
                  onBlur={validateTopUpAmount}
                  keyboardType="number-pad"
                  maxLength={7}
                  returnKeyType={'done'}
                  underlineColorAndroid={null}
                />
              </View>
              <View style={styles.SliderContainer}>
                {!!sliderWidth && showRangeSlider && <RangeSlider
                  ref={sliderRef}
                  sliderWidth={sliderWidth}
                  step={gameBigBlind || 1}
                  onValueChange={setSliderValue}
                  rangeValue={+topUpData.sliderContent}
                  min={topUpData.minBuyIn}
                  max={topUpData.maxBuyIn}
                  sliderType={SliderType.REANIMATED}
                />}
                <View style={styles.BuyInLabelContainer}>
                  <CustomTextInput
                    ref={minBuyInText}
                    style={styles.BuyInLabel}
                    editable={false}
                    pointerEvents={'none'}
                    underlineColorAndroid={null}
                  />
                  <CustomTextInput
                    ref={maxBuyInText}
                    style={styles.BuyInLabel}
                    editable={false}
                    pointerEvents={'none'}
                    underlineColorAndroid={null}
                  />
                </View>
              </View>

              <View style={styles.TopUpButtonContainer} onLayout={({ nativeEvent }) => setSliderWidth(nativeEvent.layout.width)}>
                <CustomPressable
                  useRn={true}
                  buttonType={ButtonType.LARGE}
                  style={styles.TopUpButton}
                  onPress={() => {
                    validateTopUpAmount()
                    onTopUpPress(+topUpData.sliderContent)
                  }}
                >
                  <CustomText style={styles.TopUpButtonText}>Top-up</CustomText>
                </CustomPressable>
                <CustomTextInput ref={promoBalanceText} style={styles.PromoBalanceText} editable={false} underlineColorAndroid={null} />
              </View>
            </View>
          </View>
          <View ref={errorTrueRef} style={styles.TopupErrorMessageContainer}>
            <View style={styles.ContentContainer}>
              <View ref={emoticonRef} style={styles.TopUpButtonsContainer}>
                <CustomImage style={styles.CashEmoji} source={images['image_cash_emoji']} />
              </View>
              <CustomTextInput
                ref={topUpMessageRef}
                style={styles.AvailabilityMessage}
                editable={false}
                pointerEvents={'none'}
                multiline={true}
                underlineColorAndroid={null}
              />
            </View>
            <View ref={overrideTopupRef} style={styles.TopUpButtonsContainer}>
              <CustomPressable
                useRn={true}
                style={[styles.TopUpButton, styles.ButtonWidth, styles.TopUpButtonOverride]}
                onPress={overrideTopUp}
                buttonType={ButtonType.LARGE}
              >
                <CustomText style={styles.TopUpButtonText}>Top-up</CustomText>
              </CustomPressable>
              <CustomPressable
                useRn={true}
                style={[styles.TopUpButton, styles.ButtonWidth, styles.CancelButton, styles.TopUpButtonOverride]}
                onPress={() => closeModal()}
                buttonType={ButtonType.LARGE}
              >
                <CustomText style={styles.TopUpButtonText}>Cancel</CustomText>
              </CustomPressable>
            </View>
            <View ref={addCashButtonRef} style={styles.TopUpButtonsContainer}>
              <CustomPressable useRn={true} style={styles.AddCashErrorButton} onPress={goToAddCash}>
                <CustomText style={styles.TopUpButtonText}>
                  {isPracticeGame ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                </CustomText>
              </CustomPressable>
            </View>
            <CustomTextInput
              ref={promoBalanceTextErrorCase}
              style={styles.PromoBalanceText}
              editable={false}
              underlineColorAndroid={null}
            />
          </View>
          <View ref={loaderContainerRef} style={styles.LoaderContainer}>
            <ActivityIndicator ref={loaderRef} color={colors.palette.grey99} size={'large'} />
          </View>
        </CustomPressable>
      </SwipeModal>
    )
  }),
)

export const PokerModalTopup = forwardRef((props: PokerModalTopupProps, ref) => {
  const store = useStores()

  const [data, setData] = useState({
    gameBigBlind: null,
    gameSmallBlind: null,
    gameId: null,
    isPracticeGame: false,
  })

  const topUpModalRef = useRef(null)
  const sliderContent = useRef<string>('0')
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

    if (userStake < gameMaxBuyIn && userStake > gameMinBuyIn) {
      _gameMaxBuyIn = Math.floor(userStake)
    }

    if (userStake < gameMinBuyIn) {
      topUpModalRef.current.setTopUpData(_gameMinBuyIn, _gameMaxBuyIn, false, override, topUpAvailabilityMessage, 101)
    } else {
      topUpModalRef.current.setTopUpData(_gameMinBuyIn, _gameMaxBuyIn, isTopUpAllowed, override, topUpAvailabilityMessage, errorCode)
    }

    if (isTopUpAllowed && _gameMaxBuyIn) {
      sliderContent.current = `${_gameMaxBuyIn}`
      topUpModalRef.current.setTopUpInput(_gameMaxBuyIn)
      topUpModalRef.current.setSliderContent(_gameMaxBuyIn)
    }

    topUpModalRef.current.setIsLoading(false)
  }, [])

  const overrideTopUp = useRef(async () => {
    const table = store.PokerTables.activeTable.newGameEngine ? store.PokerTables.activeTable : store.PokerTables.activeTable.c
    const data = await table.getUserTopUpAvailability(currGameState.current.userSeatId, 1)
    if (data?.success) {
      updateModalUI(data)
    }
  }).current

  const onTopUpPress = useRef(async (topUpAmount) => {
    const table = store.PokerTables.activeTable.newGameEngine ? store.PokerTables.activeTable : store.PokerTables.activeTable.c
    currGameState.current.setGameState({ isTopUpSuccess: false, isTopUpPending: true })
    await table.topUpUserChips(topUpAmount)
    topUpModalRef.current?.hide()
  }).current

  const show = async (gameState) => {
    StatusBar.setHidden(false)
    topUpModalRef.current.setIsLoading(true)

    topUpModalRef?.current && topUpModalRef.current.show()

    currGameState.current = gameState
    const { gameBigBlind, gameSmallBlind, gameId, userSeatId, isPrivateTable, isPracticeGame } = gameState || {}

    if (isPrivateTable) {
      topUpModalRef.current && topUpModalRef.current.setPromoBalanceText(translate('tourney.promoBalanceNotAllowed'))
    } else {
      topUpModalRef.current && topUpModalRef.current.setPromoBalanceText('')
    }

    setData({
      gameBigBlind,
      gameSmallBlind,
      gameId,
      isPracticeGame: isPracticeGame || !Device.isFull,
    })

    const table = store.PokerTables.activeTable.newGameEngine ? store.PokerTables.activeTable : store.PokerTables.activeTable.c
    const topUpData = await table.getUserTopUpAvailability(userSeatId, 0)
    if (topUpData?.success) {
      topUpData && updateModalUI(topUpData)
    }
  }

  const hide = () => {
    topUpModalRef.current?.hide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <PokerModalTopupComponent
      ref={topUpModalRef}
      overrideTopUp={overrideTopUp}
      onTopUpPress={onTopUpPress}
      gameBigBlind={data.gameBigBlind}
      gameSmallBlind={data.gameSmallBlind}
      gameId={data.gameId}
      isPracticeGame={data.isPracticeGame}
    />
  )
})
