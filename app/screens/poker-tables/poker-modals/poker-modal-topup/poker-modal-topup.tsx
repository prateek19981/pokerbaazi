import React, { FC, forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, StatusBar, View } from 'react-native'

import {
  ButtonType,
  CustomImage,
  CustomPressable,
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  Icon,
  RangeSlider,
  SliderType,
  StateRestrictNudge,
  SwipeModal,
  SwipeModalRef
} from '@components'
import { PokerTableType, useStores } from '@models'
import { convertNumberToCommasKLC, Device, EVENT_INITIATIONS } from '@utils'
import { translate } from '@translate'
import { colors } from '@theme'
import { GameVariants, SnackbarStatus, ToasterPriority } from '@constants'

import {
  PokerModalTopupProps,
  PokerModalTopUpComponentProps,
  TopupDataRef,
  STATUS_CODE,
  ErrorComponentConfig,
  TopUpModalErrorComponentProps,
  TopUpOverrideButtonComponentProps,
  MainButtonComponentProps,
  ErrorComponentConfigInterface
} from './poker-modal-topup.props'
import { styles } from './poker-modal-topup.styles'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { TAB_ITEMS } from '../poker-modal-settings/poker-modal-settings'
import { getImage } from '@assets'
import { RangeSliderReanimatedRef } from '../../../../components/range-slider/range-slider.reanimated/range-slider.reanimated'
import { GameState } from '@services'

export interface PokerModalTopupRef {
  show: (gameState: GameState) => void
  hide: () => void
  setTopUpInput: (value: string) => void
  setSliderContent: (value: string) => void
  setIsLoading: (loading: boolean) => void
  setBalance: (balance: number) => void
  setTopUpData: (minBuyIn: number, maxBuyIn: number, isTopUpAllowed: boolean, override: boolean, topUpMessage: string, errorCode: number) => void
  setPromoBalanceText: (value: string) => void
}

const LoaderComponent: FC = () => (
  <ActivityIndicator animating={true} color={colors.palette.lightblue} size={'large'} />
)

const TopUpOverrideButtonComponent: React.FC<TopUpOverrideButtonComponentProps> = memo((props) => {
  const { closeModal, overrideTopUp } = props
  return (
    <View style={styles.OverrideButtonContainer}>
      <CustomTouchableOpacity style={[styles.TopUpButton, styles.OverrideButton, styles.CancelButton]} onPress={closeModal}>
        <CustomText style={styles.TopUpButtonText}>{translate('pokerTable.cancel')}</CustomText>
      </CustomTouchableOpacity>
      <CustomTouchableOpacity style={[styles.TopUpButton, styles.OverrideButton]} onPress={overrideTopUp}>
        <CustomText style={styles.TopUpButtonText}>{translate('pokerTable.topUp')}</CustomText>
      </CustomTouchableOpacity>
    </View>
  )
})

const MainButtonComponent: FC<MainButtonComponentProps> = memo((props) => {
  const { statusCode, closeModal, overrideTopUp, goToAddCash, isPracticeGame, onTopUpButtonPress } = props
  if (statusCode === STATUS_CODE.TOPUP_OVERRIDE) {
    return <TopUpOverrideButtonComponent closeModal={closeModal} overrideTopUp={overrideTopUp} />
  }
  let onButtonPress: FunctionType = () => {}
  let buttonText: string
  switch (statusCode) {
    case STATUS_CODE.ACTION_MODAL_SHOW:
      buttonText = translate('pokerTable.topUp')
      onButtonPress = onTopUpButtonPress
      break
    case STATUS_CODE.INSUFFICIENT_FUNDS:
      buttonText = isPracticeGame ? translate('pokerTable.claimFreeChips') : 'Add Cash'
      onButtonPress = goToAddCash
      break
    case STATUS_CODE.MAXIMUM_BALANCE:
      buttonText = translate('pokerTable.underStood')
      onButtonPress = closeModal
      break
    default:
      buttonText = 'Retry'
      onButtonPress = closeModal
      break
  }

  return (
    <CustomPressable useRn={true} style={styles.TopUpButton} buttonType={ButtonType.LARGE} onPress={onButtonPress}>
      <CustomText style={styles.TopUpButtonText}>{buttonText}</CustomText>
    </CustomPressable>
  )
})

const TopUpModalErrorComponent: FC<TopUpModalErrorComponentProps> = (props) => {
  const { statusCode, balance } = props
  if (statusCode === STATUS_CODE.PLAYER_NOT_SEATED) {
    return null
  }

  const { errorType, errorTitle, errorSubTitle } = ErrorComponentConfig[statusCode] as ErrorComponentConfigInterface
  let formattedSubTitle: string = errorSubTitle
  if (statusCode === STATUS_CODE.INSUFFICIENT_FUNDS) {
    formattedSubTitle = errorSubTitle.replace('__USER_BALANCE__', `${translate('common.rupee')}${convertNumberToCommasKLC(balance)}`)
  }

  return (
    <View style={styles.ErrorContainer}>
      <CustomImage source={getImage(errorType)} style={styles.ErrorImage} />
      <View style={styles.ErrorTextContainer}>
        <CustomText style={styles.ErrorTitle}>{errorTitle}</CustomText>
        <CustomText style={styles.ErrorSubTitle}>{formattedSubTitle}</CustomText>
      </View>
    </View>
  )
}

const PokerModalTopupComponent = forwardRef((props: PokerModalTopUpComponentProps, ref) => {
  const { overrideTopUp, onTopUpPress, gameBigBlind, gameSmallBlind, gameId, isPracticeGame, onBuyinPreferencesClick } = props
  const store = useStores()

  const topUpRef = useRef<SwipeModalRef>(null)
  const inputRef = useRef(null)
  const sliderRef = useRef<RangeSliderReanimatedRef>(null)

  const [statusCode, setStatusCode] = useState<STATUS_CODE>(STATUS_CODE.LOADING)
  const [topUpInputText, setTopUpInputText] = useState<string>('')
  const [promoBalanceTextValue, setPromoBalanceTextValue] = useState<string>('')
  const [minBuyInTextValue, setMinBuyInTextValue] = useState<string>('')
  const [maxBuyInTextValue, setMaxBuyInTextValue] = useState<string>('')
  const [balanceText, setBalanceText] = useState<string>('')
  const [topUpInputFocused, setTopUpInputFocused] = useState<boolean>(false)

  const [sliderWidth, setSliderWidth] = useState<number>(0)
  const topUpData = useRef<TopupDataRef>({
    minBuyIn: 0,
    maxBuyIn: 0,
    isTopUpAllowed: false,
    sliderContent: '',
    override: false,
    errorCode: 0
  }).current

  const setPromoBalanceText = useRef((value) => {
    setPromoBalanceTextValue(value)
  }).current

  const setBalance = useRef((balance) => {
    setBalanceText(convertNumberToCommasKLC(balance).toString())
  }).current

  const setTopUpInput = useRef((value) => {
    setTopUpInputText(value)
  }).current

  const setSliderContent = useRef((value) => {
    topUpData.sliderContent = `${value}`
  }).current

  const hide = useRef(() => {
    // StatusBar.setHidden(true)
    topUpRef.current?.hide()
    Keyboard.dismiss()
  }).current

  const closeModal = (): void => {
    hide()
    setTopUpInput(topUpData.maxBuyIn)
    sliderRef.current && sliderRef.current.setValue(topUpData.maxBuyIn)
    setSliderContent(topUpData.maxBuyIn)
  }

  const setIsLoading = useCallback((loading: boolean) => {
    if (loading) {
      setStatusCode(STATUS_CODE.LOADING)
    } else {
      if (topUpData.isTopUpAllowed) {
        setStatusCode(STATUS_CODE.ACTION_MODAL_SHOW)
      } else {
        if (topUpData.errorCode === 5015) {
          setStatusCode(STATUS_CODE.PLAYER_NOT_SEATED)
          closeModal()
          store.ToasterStore.showSnackbar(
            { status: SnackbarStatus.REQUESTED, error: 'pokerTable.topUpNotSitting' },
            { priority: ToasterPriority.HIGH }
          )
        } else {
          if (topUpData.errorCode === 5008 || topUpData.errorCode === 104) {
            setStatusCode(STATUS_CODE.INSUFFICIENT_FUNDS)
          } else if (topUpData.errorCode === 5013) {
            setStatusCode(STATUS_CODE.MAXIMUM_BALANCE)
          } else if (topUpData.override) {
            setStatusCode(STATUS_CODE.TOPUP_OVERRIDE)
          }
        }
      }
    }
  }, [topUpData.errorCode, topUpData.override])

  const setTopUpData = useRef(
    (minBuyIn: number, maxBuyIn: number, isTopUpAllowed: boolean, override: boolean, topUpMessage: string, errorCode: number) => {
      setMinBuyInTextValue(`${translate('common.rupee')}${minBuyIn}`)
      setMaxBuyInTextValue(`${translate('common.rupee')}${maxBuyIn}`)

      topUpData.minBuyIn = minBuyIn
      topUpData.maxBuyIn = maxBuyIn
      topUpData.sliderContent = `${maxBuyIn}`
      sliderRef.current && sliderRef.current.setValue(maxBuyIn)
      topUpData.isTopUpAllowed = isTopUpAllowed
      topUpData.override = override
      topUpData.errorCode = errorCode
    }
  ).current

  const show = (): void => {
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
    setPromoBalanceText
  }))

  const validateTopUpAmount = (): void => {
    if (parseInt(topUpData.sliderContent) < topUpData.minBuyIn) {
      topUpData.sliderContent = String(topUpData.minBuyIn)
    } else if (parseInt(topUpData.sliderContent) > topUpData.maxBuyIn) {
      topUpData.sliderContent = String(topUpData.maxBuyIn)
    }
    setTopUpInputText(topUpData.sliderContent)
    sliderRef.current && sliderRef.current.setValue(parseInt(topUpData.sliderContent))
  }

  const handleInputFocus = useRef(() => {
    setTopUpInputFocused(true)
  }).current

  const handleInputBlur = (): void => {
    setTopUpInputFocused(false)
    validateTopUpAmount()
  }

  const setSliderValue = (value: number): void => {
    setSliderContent(value)
    setTopUpInputText(value.toString())
  }

  const changeText = (value: string | any | ((prevState: string) => string)): void => {
    value = value.replace(/[^0-9]/g, '')
    value = value ? parseInt(value) : ''

    if (value !== '') {
      setSliderContent(value)
      sliderRef.current?.setValue(value)
    }

    setSliderValue(value)
  }

  const goToAddCash = (): void => {
    closeModal()
    if (isPracticeGame) {
      store.CashierStore.claimPracticeChips()
    } else {
      PokerGameUtils.handleAddCash(EVENT_INITIATIONS.TOP_UP_MODAL)
    }
  }

  const onTopupMinShortcutPress = useRef(() => {
    setSliderContent(topUpData.minBuyIn)
    sliderRef.current?.setValue(topUpData.minBuyIn)
    setTopUpInputText(topUpData.minBuyIn.toString())
  }).current

  const onTopupMaxShortcutPress = useRef(() => {
    setSliderContent(topUpData.maxBuyIn)
    sliderRef.current?.setValue(topUpData.maxBuyIn)
    setTopUpInputText(topUpData.maxBuyIn.toString())
  }).current

  const onBuyInPreferencePress = useRef(() => {
    closeModal()
    onBuyinPreferencesClick()
  }).current

  const onTopUpButtonPress = useCallback(() => {
    validateTopUpAmount()
    onTopUpPress(+topUpData.sliderContent)
  }, [topUpData.sliderContent, onTopUpPress, validateTopUpAmount])

  const stateRestrictionInfo = !isPracticeGame ? store.AppStateStore.getUserStateRestrictedInfo('TABLE_TOP_UP') : {}

  return (
    <SwipeModal
      tag={'PokerModalTopUp'}
      ref={topUpRef}
      onBackdropPress={closeModal}
      onModalHide={closeModal}
      showHeader={false}
      animationOffset={-500}
      modalStyle={styles.ModalStyle}
      containerStyle={styles.SwipeModalWrapper}
      contentContainerStyle={styles.ModalContentContainer}
      avoidKeyboard={true}
      keyboardVerticalOffset={-100}
      enableSwipe={false}
    >
      <CustomTouchableOpacity
        activeOpacity={1}
        style={[styles.Container, stateRestrictionInfo?.nudgeVisible && styles.ContainerRestricted]}
        onPress={() => {
          Keyboard.dismiss()
        }}
      >
        {statusCode === STATUS_CODE.LOADING
          ? (
            <LoaderComponent />
          )
          : (
            <View style={styles.ModalInfoContainer}>
              <View style={styles.Header}>
                <CustomText style={styles.Title}>
                  {gameSmallBlind}/{gameBigBlind} ({gameId ? GameVariants[gameId].toUpperCase() : ''})
                </CustomText>
              </View>
              <View style={styles.TopUpParentAndButtonContainer}>
                {statusCode === STATUS_CODE.ACTION_MODAL_SHOW
                  ? (
                    <View style={styles.TopUpParentContainer}>
                      <View style={styles.TopUpActionsContainer}>
                        <View style={styles.AddCashBalanceContainer}>
                          <View style={styles.BalanceContainer}>
                            <CustomText style={styles.Balance}>Balance: </CustomText>
                            <CustomTextInput
                              style={styles.BalanceValue}
                              editable={false}
                              pointerEvents={'none'}
                              underlineColorAndroid={undefined}
                              value={balanceText}
                            />
                          </View>
                          <CustomTouchableOpacity style={styles.AddCashButton} onPress={goToAddCash}>
                            <CustomText style={styles.SmallText}>
                              {isPracticeGame ? translate('pokerTable.claimFreeChips') : 'Add Cash'}
                            </CustomText>
                          </CustomTouchableOpacity>
                        </View>
                        <View>
                          <View style={styles.ContentContainer}>
                            <View style={styles.TopUpTextAndInputContainer}>
                              <CustomText style={styles.TopUpText}>Top-up to</CustomText>
                              <View style={[styles.TopUpInputContainer, topUpInputFocused ? styles.TopUpInputContainerFocused : {}]}>
                                <CustomTextInput
                                  style={[styles.TopUpInput, styles.TopUpInputText]}
                                  onChangeText={(text) => changeText(text)}
                                  onFocus={handleInputFocus}
                                  onBlur={handleInputBlur}
                                  keyboardType={'number-pad'}
                                  clearButtonMode={'never'}
                                  selectTextOnFocus={true}
                                  maxLength={7}
                                  returnKeyType={'done'}
                                  underlineColorAndroid={colors.palette.transparent}
                                  value={translate('common.rupee') + topUpInputText}
                                />
                                {!topUpInputFocused
                                  ? (
                                    <CustomTouchableOpacity onPress={() => inputRef.current?.focus()}>
                                      <CustomImage source={getImage('edit_pen_icon')} style={styles.EditIcon} />
                                    </CustomTouchableOpacity>
                                  )
                                  : null}
                              </View>
                            </View>
                            <RangeSlider
                              ref={sliderRef}
                              sliderWidth={sliderWidth}
                              step={gameBigBlind || 1}
                              onValueChange={setSliderValue}
                              rangeValue={+topUpData.sliderContent}
                              min={topUpData.minBuyIn}
                              max={topUpData.maxBuyIn}
                              sliderType={SliderType.REANIMATED}
                              maxThumb={'range_slider_thumb'}
                              thumbWidth={34}
                              thumbHeight={22}
                              customSliderStyle={styles.SliderContainerStyle}
                            />
                            <View
                              style={styles.TopUpLabelContainer}
                              onLayout={({ nativeEvent }) => setSliderWidth(nativeEvent.layout.width - 40)}
                            >
                              <CustomTouchableOpacity style={styles.BuyInLabel} onPress={onTopupMinShortcutPress}>
                                <CustomText style={styles.BuyInLabelText}>{minBuyInTextValue}</CustomText>
                              </CustomTouchableOpacity>
                              <CustomTouchableOpacity style={styles.BuyInLabel} onPress={onTopupMaxShortcutPress}>
                                <CustomText style={styles.BuyInLabelText}>{maxBuyInTextValue}</CustomText>
                              </CustomTouchableOpacity>
                            </View>
                          </View>
                        </View>
                      </View>
                      <CustomTouchableOpacity onPress={onBuyInPreferencePress} style={styles.WaitingListInfoContainer}>
                        <CustomText style={styles.WaitingListInfo}>Configure Top-up Preferences</CustomText>
                        <Icon name="ios-arrow-forward" color={colors.palette.grayBD} />
                      </CustomTouchableOpacity>
                    </View>
                  )
                  : (
                    <TopUpModalErrorComponent statusCode={statusCode} balance={balanceText} />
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
                <View>
                  <MainButtonComponent
                    statusCode={statusCode}
                    closeModal={closeModal}
                    overrideTopUp={overrideTopUp}
                    goToAddCash={goToAddCash}
                    isPracticeGame={isPracticeGame}
                    onTopUpButtonPress={onTopUpButtonPress}
                  />
                  {promoBalanceTextValue?.length > 0 && (
                    <CustomTextInput
                      value={promoBalanceTextValue}
                      style={styles.PromoBalanceText}
                      editable={false}
                      underlineColorAndroid={undefined}
                    />
                  )}
                </View>
              </View>
            </View>
          )}
      </CustomTouchableOpacity>
    </SwipeModal>
  )
})

export const PokerModalTopup = forwardRef((props: PokerModalTopupProps, ref) => {
  const store = useStores()

  const { componentsRef } = props

  const [data, setData] = useState({
    gameBigBlind: null,
    gameSmallBlind: null,
    gameId: null,
    isPracticeGame: false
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
    topUpModalRef.current.setTopUpData(_gameMinBuyIn, _gameMaxBuyIn, isTopUpAllowed, override, topUpAvailabilityMessage, errorCode)

    if (isTopUpAllowed && _gameMaxBuyIn) {
      sliderContent.current = `${_gameMaxBuyIn}`
      topUpModalRef.current.setTopUpInput(_gameMaxBuyIn)
      topUpModalRef.current.setSliderContent(_gameMaxBuyIn)
    }

    topUpModalRef.current.setIsLoading(false)
  }, [])

  const overrideTopUp = useRef(async () => {
    const table = store.PokerTables.activeTable?.newGameEngine ? store.PokerTables.activeTable : store.PokerTables.activeTable?.c
    const data = await table.getUserTopUpAvailability(currGameState.current.userSeatId, 1)
    if (data?.success) {
      updateModalUI(data)
    }
  }).current

  const onTopUpPress = useRef(async (topUpAmount) => {
    const table = store.PokerTables.activeTable?.newGameEngine ? store.PokerTables.activeTable : store.PokerTables.activeTable?.c
    currGameState.current.setGameState({ isTopUpSuccess: false, isTopUpPending: true })
    await table.topUpUserChips(topUpAmount)
    topUpModalRef.current?.hide()
  }).current

  const show = async (gameState): Promise<void> => {
    const { gameBigBlind, gameSmallBlind, gameId, userSeatId, isPrivateTable, isPracticeGame } = gameState || {}
    if (!isPracticeGame && store.AppStateStore.shouldShowRGModal()) {
      store.AppStateStore.showRGModal(true, undefined, gameSmallBlind, gameBigBlind, gameId)
      return
    }
    // StatusBar.setHidden(false)
    topUpModalRef.current.setIsLoading(true)

    topUpModalRef?.current && topUpModalRef.current.show()

    currGameState.current = gameState

    if (isPrivateTable) {
      topUpModalRef.current && topUpModalRef.current.setPromoBalanceText(translate('tourney.promoBalanceNotAllowed'))
    } else {
      topUpModalRef.current && topUpModalRef.current.setPromoBalanceText('')
    }

    const table = store.PokerTables.activeTable?.newGameEngine ? store.PokerTables.activeTable : store.PokerTables.activeTable?.c
    const topUpData = await table.getUserTopUpAvailability(userSeatId, 0)

    if (topUpData?.success) updateModalUI(topUpData)

    setData({
      gameBigBlind,
      gameSmallBlind,
      gameId,
      isPracticeGame: isPracticeGame || !Device.isFull
    })
  }

  const hide = (): void => {
    topUpModalRef.current?.hide()
  }

  const onBuyinPreferencesClick = useRef(() => {
    componentsRef.settings.current?.show(store.PokerTables.activeTable as PokerTableType, TAB_ITEMS.BUY_IN)
  }).current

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
      onBuyinPreferencesClick={onBuyinPreferencesClick}
    />
  )
})

PokerModalTopup.displayName = 'PokerModalTopup'
