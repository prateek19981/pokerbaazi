import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef, useState, useCallback } from 'react'
import { ActivityIndicator, Keyboard, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { ModalAnimation, ModalType } from '@baazi-games/rn-components-swipe-modal'

import { CustomImage, CustomImageBackground, CustomPressable, CustomText, CustomTextInput, StateRestrictNudge, SwipeModal } from '@components'
import { convertNumberToCommasKLC, Device, images, RequestTrace, TRACE_TYPE, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { COIN_TYPE, GAME_LIST_TYPE, GameVariants, LOBBY_ID } from '@constants'
import { useStores } from '@models'
import { Logger } from '@services'

import { AOFModalBuyInComponentProps } from './aof-modal-buy-in.props'
import { makeStyles } from './aof-modal-buy-in.styles'
import { SVGS } from '@assets'

const AOFModalBuyInComponent = memo(
  forwardRef((props: AOFModalBuyInComponentProps, ref) => {
    const { smallBlind, bigBlind, gameId, onModalHide, onPress, modalLoaderRef, modalLoaderContainerRef, loaderRef, loaderContainerRef, listType } = props
    const store = useStores()
    const navigation = useNavigation()

    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    const errorFalseRef = useRef<View>(null)

    const buyInRef = useRef(null)

    const inputRef = useRef(null)
    const balanceTextRef = useRef(null)
    const topUpMessageRef = useRef(null)
    const errorTrueRef = useRef<View>(null)
    const addCashContainerRef = useRef<View>(null)

    const minBuyInText = useRef(null)

    const setBuyInInput = useRef((value) => {
      inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
    }).current

    const setMinBuyInRef = useRef((value) => {
      minBuyInText.current.setNativeProps({ text: `${value}` })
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

    const toggleAddCash = useRef((value: 'flex' | 'none') => {
      addCashContainerRef.current && addCashContainerRef.current.setNativeProps({ display: value })
    }).current

    const setBalance = useRef((balance: number) => {
      balanceTextRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(balance)}` })
    }).current

    const closeModal = useRef(() => {
      onModalHide()
    }).current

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

    const onPressBuyIn = () => {
      onPress()
    }

    const goToAddCash = () => {
      if (Device.isFree) {
        store.CashierStore.claimPracticeChips()
      } else {
        trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore, {
          clicked_item_text: 'Add Cash',
          clicked_item_section: 'BuyIn Popup',
          gameType: GameVariants[gameId],
          listType: GAME_LIST_TYPE.All_IN_OR_FOLD,
          screenName: store.NavigationState.currentRouteName || '',
          bigBlind
        })
        closeModal()
        navigation.navigate('CashierAddCash')
      }
    }

    useImperativeHandle(ref, () => ({
      show,
      hide,
      setBuyInInput,
      setMinBuyInRef,
      setBalance,
      setTopUpMessageRef,
      setErrorFalseRef,
      setErrorTrueRef,
      toggleAddCash
    }))

    const stateRestrictionInfo =  store.AppStateStore.getUserStateRestrictedInfo('CASH_BUYIN')
    const isBuyInDisabled = stateRestrictionInfo?.isRestricted

    return (
      <SwipeModal
        tag={'AofGameBuyIn'}
        ref={buyInRef}
        onBackdropPress={closeModal}
        // onModalHide={closeModal}
        showHeader={false}
        animationOffset={-500}
        containerStyle={styles.ModalContainer}
        loaderContainerStyle={styles.LoaderContainer}
        modalStyle={styles.Modal}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
        loaderRef={modalLoaderRef}
        loaderContainerRef={modalLoaderContainerRef}
        backdropColor={colors.palette.black35}
        modalType={ModalType.REANIMATED}
        inOutAnimation={ModalAnimation.SPRING}
        springConfig={{ damping: 12, mass: 0.55 }}
      >
        <CustomImageBackground source={images.image_aof_buyin_bg} contentFit={'contain'} style={styles.ContainerImage}>
          <CustomPressable animated={false} style={styles.Container} onPress={Keyboard.dismiss}>
            <View style={styles.Nodge} />
            <View style={[styles.Header, stateRestrictionInfo?.nudgeVisible && styles.HeaderRestricted]}>
              <View style={styles.TitleContainer}>
                <CustomImage style={styles.Chips} source={images.image_chips} />
                <CustomText style={styles.Title}>
                  {`${bigBlind}/${smallBlind} `}({gameId ? GameVariants[gameId].toUpperCase() : ''})
                </CustomText>
              </View>
              <View style={styles.AddCashProgressContainer} ref={addCashContainerRef}>
                <View style={styles.BalanceContainer}>
                  <CustomText style={styles.Balance}>{translate('pokerTable.balance')}:  </CustomText>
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
                    {Device.isFree || listType === GAME_LIST_TYPE.PRACTICE_GAME ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                  </CustomText>
                </CustomPressable>
              </View>
            </View>
            <View style={styles.ContentContainer}>
              {stateRestrictionInfo?.nudgeVisible && (
                <StateRestrictNudge
                  title={stateRestrictionInfo?.title}
                  subTitle={stateRestrictionInfo?.subTitle}
                  isRestricted={stateRestrictionInfo?.isRestricted}
                  isDark
                  style={styles.StateRestrictNudge}
                />
              )}
              <View ref={errorFalseRef}>
                <CustomPressable disabled={isBuyInDisabled} animated={true} style={[styles.BuyInButton, isBuyInDisabled && styles.BuyInButtonDisabled]} onPress={onPressBuyIn}>
                  <CustomText style={[styles.BuyInButtonText, isBuyInDisabled && styles.BuyInTextDisabled]}>Buy-in For ₹</CustomText>
                  <CustomTextInput
                    ref={inputRef}
                    style={[styles.BuyInInput, isBuyInDisabled && styles.BuyInTextDisabled]}
                    keyboardType={'number-pad'}
                    maxLength={7}
                    returnKeyType={'done'}
                    underlineColorAndroid={null}
                    editable={false}
                  />
                  {/* <IconHeader icon={'header-back'} size={26} color={colors.palette.white} style={styles.IconBack} /> */}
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
          </CustomPressable>
        </CustomImageBackground>
      </SwipeModal>
    )
  })
)

export const AOFModalBuyIn = observer(() => {
  const aofGameBuyIn = useRef(null)
  const modalLoaderRef = useRef<View>(null)
  const modalLoaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const loaderContainerRef = useRef<View>(null)
  const aofGameSelected = useRef(null)
  const buyInEnabledRef = useRef(true)

  const store = useStores()
  const { aofModalData } = store.BuyinModalStore
  const [data, setData] = useState({
    tableId: null,
    bigBlind: null,
    smallBlind: null,
    gameId: 1,
    listType: null
  })

  const [buyInData, setBuyInState] = useState({
    minBuyIn: 0,
    maxBuyIn: 0,
    sliderContent: '0'
  })

  const handleBuyInData = useRef((data) => {
    setBuyInState((prevState) => ({
      ...prevState,
      ...data
    }))
  }).current

  const validateBuyInValues = ({ minBuyIn, balance, errorMessage }) => {
    if (balance < minBuyIn) {
      aofGameBuyIn.current && aofGameBuyIn.current.setErrorFalseRef('none')
      aofGameBuyIn.current && aofGameBuyIn.current.setErrorTrueRef('flex')
      aofGameBuyIn.current &&
        aofGameBuyIn.current.setTopUpMessageRef(translate('pokerTable.topUpInsufficientFunds'))
    }
    else if ((!minBuyIn && minBuyIn !== 0) || (!balance && balance !== 0)) {
      aofGameBuyIn.current && aofGameBuyIn.current.setErrorFalseRef('none')
      aofGameBuyIn.current && aofGameBuyIn.current.setErrorTrueRef('flex')
      aofGameBuyIn.current && aofGameBuyIn.current.toggleAddCash('none')
      aofGameBuyIn.current &&
        aofGameBuyIn.current.setTopUpMessageRef(errorMessage || translate('pokerTable.somethingWentWrong'))
    }
    else {
      aofGameBuyIn.current && aofGameBuyIn.current.setErrorFalseRef('flex')
      aofGameBuyIn.current && aofGameBuyIn.current.setErrorTrueRef('none')
      aofGameBuyIn.current && aofGameBuyIn.current.toggleAddCash('flex')
    }
  }

  const updateModalUI = useRef((data) => {
    const { minBuyIn, balance } = data
    const roundedMinBuyIn = Math.ceil(minBuyIn)

    if (balance || balance === 0) {
      aofGameBuyIn.current && aofGameBuyIn.current.setBalance(balance)
    }

    validateBuyInValues(data)

    aofGameBuyIn.current && aofGameBuyIn.current.setBuyInInput(roundedMinBuyIn)
    handleBuyInData({
      minBuyIn: roundedMinBuyIn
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

  const show = useRef(async (data) => {
    if (store.AppStateStore.shouldShowRGModal()) {
      store.AppStateStore.showRGModal(false, undefined, data?.smallBlind, data.bigBlind, data.miniGameTypeId)
      return
    }
    buyInEnabledRef.current = true
    aofGameSelected.current = data
    showModalLoader()
    aofGameBuyIn.current?.show()
    let updatedData
    try {
      const { balance, practiceBalance } = await store.PokerTables.getUserBalance()
      updatedData = { ...data, balance: data.coinTypeId === COIN_TYPE.CASH ? balance : practiceBalance }
    } catch (e) {
      Logger.error(`'AOF_GET_USER_BALANCE_ERROR': ${e}`, e)
      updatedData = { ...data, minBuyIn: undefined, maxBuyIn: undefined, balance: undefined, errorMessage: Device.isRelease ? translate('pokerTable.somethingWentWrong') : e }
    }
    const { smallBlind, bigBlind, tableId } = data

    setData({ ...data, smallBlind, bigBlind, tableId })

    hideModalLoader()
    updateModalUI(updatedData)
  }).current

  const hide = useRef(() => {
    Keyboard.dismiss()
    aofGameBuyIn.current?.hide()
    hideLoader()
    hideModalLoader()
    store.BuyinModalStore.setAofModalData(null)
  }).current

  const onBuyInPress = useCallback(async () => {
    showLoader()
    store.PokerTables.setCashGamesRecentlyPlayedFrequency(
      aofGameSelected?.current?.gameId || 0,
      aofGameSelected?.current?.smallBlind || 0,
      aofGameSelected?.current?.bigBlind || 0,
      aofGameSelected?.current?.coinTypeId === COIN_TYPE.CASH,
      aofGameSelected?.current?.coinTypeId === COIN_TYPE.PRACTICE,
      LOBBY_ID.ALL_IN_OR_FOLD
    )
    if (buyInEnabledRef.current) {
      buyInEnabledRef.current = false
      RequestTrace.startCustomTrace(TRACE_TYPE.TABLE_JOINING, aofModalData?.serverAddress)
      await store.PokerTables.joinGameRequest(aofGameSelected.current.configId, null, 'Allinfold')
    }
    store.BuyinModalStore.setAofModalData(null)
  }, [aofModalData])

  useEffect(() => {
    if (aofModalData) {
      show(aofModalData)
    } else {
      hide()
    }
  }, [aofModalData])

  return (
    <AOFModalBuyInComponent
      ref={aofGameBuyIn}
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
      listType={data.listType}
    />
  )
})
