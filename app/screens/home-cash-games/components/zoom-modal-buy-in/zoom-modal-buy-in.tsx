import React, { forwardRef, memo, useImperativeHandle, useRef, useState, useCallback } from 'react'
import { ActivityIndicator, Keyboard, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native'

import { CustomImage, RangeSlider, SwipeModal } from '@components'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { Sentry } from '@services'
import { GameVariants } from '@constants'
import { config } from '@config'
import { ZoomModalBuyInComponentProps } from './zoom-modal-buy-in.props'

import { styles } from './zoom-modal-buy-in.styles'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

const screenId = 'PokerModalTopup'

const ZoomModalBuyInComponent = memo(
  forwardRef((props: ZoomModalBuyInComponentProps, ref) => {
    const { smallBlind, bigBlind, gameId, onModalHide, onPress, isLoading, buyInData, handleBuyInData, loaderRef, loaderContainerRef } = props
    const store = useStores()
    const navigation = useNavigation()

    const errorFalseRef = useRef<View>(null)

    const buyInRef = useRef(null)

    const inputRef = useRef<TextInput>(null)
    const balanceTextRef = useRef<TextInput>(null)
    const sliderRef = useRef(null)
    const topUpMessageRef = useRef<TextInput>(null)
    const errorTrueRef = useRef<View>(null)
    const addCashContainerRef = useRef<View>(null)

    const minBuyInText = useRef<TextInput>(null)
    const maxBuyInText = useRef<TextInput>(null)
    const zoomLobbyName = useRef(null)
    const zoomLobbyAddress = useRef(null)
    const bustOutRefId = useRef(null)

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

    const setZoomLobbyName = useRef((value) => {
      zoomLobbyName.current = value
    }).current

    const setZoomLobbyAddress = useRef((value) => {
      zoomLobbyAddress.current = value
    }).current

    const setBustOutRefId = useRef(value => {
      bustOutRefId.current = value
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
        handleBuyInData({
          sliderContent: String(buyInData.minBuyIn),
        })
      } else if (parseInt(buyInData.sliderContent) > buyInData.maxBuyIn) {
        handleBuyInData({
          sliderContent: String(buyInData.maxBuyIn),
        })
      }

      setBuyInInput(buyInData.sliderContent)
      if (changeSliderValue) {
        sliderRef.current && sliderRef.current.setValue(parseInt(buyInData.sliderContent))
      }
    }

    const changeText = (value: string | any | ((prevState: string) => string)) => {
      if (isLoading) {
        validateBuyInAmount(false)
        return
      }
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
      buyInRef.current && buyInRef.current.hide()
    }

    const onPressBuyIn = () => {
      validateBuyInAmount(false)
      if (onPress) {
        onPress(parseInt(buyInData.sliderContent))
      } else {
        store.HomeCashGamesGroupsStore.joinZoomGameRequest(
          parseInt(buyInData.sliderContent),
          zoomLobbyName.current,
          zoomLobbyAddress.current,
          !!bustOutRefId.current,
          bustOutRefId.current
        )
        setBustOutRefId(null)
        onModalHide(false)
        setBuyInInput(buyInData.maxBuyIn)
        sliderRef.current && sliderRef.current.setValue(buyInData.maxBuyIn)
        setSliderContent(buyInData.maxBuyIn)
      }

    }

    const goToAddCash = () => {
      if (Device.isFree) {
        store.CashierStore.claimPracticeChips(screenId)
      } else {
        closeModal()
        navigation.navigate('CashierAddCash')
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
      setZoomLobbyName,
      setZoomLobbyAddress,
      setBustOutRefId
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
        keyboardVerticalOffset={-140}
        enableSwipe={false}
        loaderRef={loaderRef}
        loaderContainerRef={loaderContainerRef}
      >
        <TouchableOpacity style={styles.Container} activeOpacity={1} onPress={Keyboard.dismiss}>
          <View style={styles.Header}>
            <View style={styles.Nodge} />
            <View style={styles.TitleContainer}>
              <CustomImage style={styles.Chips} source={images['image_chips']} />
              <Text style={styles.Title}>
                {`${bigBlind}/${smallBlind} `}({gameId ? GameVariants[gameId].toUpperCase() : ''})
              </Text>
            </View>
          </View>
          <View>
            <View style={styles.ContentContainer}>
              <View style={styles.AddCashProgressContainer} ref={addCashContainerRef}>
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
                <TouchableOpacity
                  activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                  style={styles.AddCashButton}
                  onPress={goToAddCash}
                >
                  <Text style={styles.SmallText}>
                    {Device.isFree ? translate('pokerTable.claimFreeChips') : translate('pokerTable.addCash')}
                  </Text>
                </TouchableOpacity>
              </View>
              <View ref={errorFalseRef}>
                <Text style={styles.BuyInText}>{translate('pokerTable.buyIn')}</Text>
                <TextInput
                  ref={inputRef}
                  style={styles.BuyInInput}
                  onChangeText={(text) => changeText(text)}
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
                    disabled={isLoading}
                  />
                </View>
                <View style={styles.BuyInLabelContainer}>
                  <TextInput
                    ref={minBuyInText}
                    style={styles.BuyInLabel}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                  <TextInput
                    ref={maxBuyInText}
                    style={styles.BuyInLabel}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                </View>
                <TouchableOpacity
                  activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                  style={styles.BuyInButton}
                  onPress={onPressBuyIn}
                  disabled={isLoading}
                >
                  {
                    isLoading
                      ? <ActivityIndicator size={'small'} color={colors.palette.white}/>
                      : <Text style={styles.BuyInButtonText}>{translate('pokerTable.buyIn')}</Text>
                  }
                </TouchableOpacity>
              </View>
              <View ref={errorTrueRef} style={styles.TopupErrorMessageContainer}>
                <TextInput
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
        </TouchableOpacity>
      </SwipeModal>
    )
  }),
)
interface ZoomModalBuyInProps {
  onPress: (buyInAmount) => void
  handleBuyInModal: () => void
  isLoading?: boolean
}
export const ZoomModalBuyIn = observer(
  (props: ZoomModalBuyInProps, ref) => {
    const zoomGameBuyIn = useRef(null)
    const loaderRef = useRef<View>(null)
    const loaderContainerRef = useRef<View>(null)

    const store = useStores()
    const [data, setData] = useState({
      tableId: null,
      bigBlind: null,
      smallBlind: null,
      gameId: 1,
      reservedSeatId: 2,
    })

    const [buyInData, setBuyInState] = useState({
      minBuyIn: 0,
      maxBuyIn: 0,
      sliderContent: '0',
      reserveSeatActionMessage: '',
      reserveTimer: 0,
    })

    const handleBuyIndata = useCallback((data) => {
      setBuyInState((prevState) => ({
        ...prevState,
        ...data,
      }))
    }, [])

    const validateBuyInValues = ({ minBuyIn, maxBuyIn, balance }) => {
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
        zoomGameBuyIn.current.setTopUpMessageRef(translate('pokerTable.somethingWentWrong'))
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
      handleBuyIndata({
        minBuyIn: roundedMinBuyIn,
        maxBuyIn: roundedMaxBuyIn,
        sliderContent: `${roundedMaxBuyIn}`,
      })
      if (data.roomName) {
        zoomGameBuyIn.current && zoomGameBuyIn.current.setZoomLobbyName(data.roomName)
      }

      if (data.serverAddress) {
        zoomGameBuyIn.current && zoomGameBuyIn.current.setZoomLobbyAddress(data.serverAddress)
      }

      if (data.sitOutRefId) {
        zoomGameBuyIn.current && zoomGameBuyIn.current.setBustOutRefId(data.sitOutRefId)
      }

    }).current

    const loaderHide = () => {
      loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
    }

    const loaderShow = () => {
      loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      loaderRef.current && loaderRef.current.setNativeProps({ animating: true })
    }

    const show = async (data) => {
      loaderShow()
      zoomGameBuyIn.current && zoomGameBuyIn.current.show()
      StatusBar.setHidden(false)
      let updatedData = data

      try { // No need to join lobby again in case of join similar
        if (!data.alreadyJoined) {
          // if (!store.isZoomLobbyConnected[data.serverAddress] || data.burstedOut) {
          await store.HomeCashGamesGroupsStore.joinZoomLobby(data.roomName, data.serverAddress)
          // }
          const response = await store.zoomLobbyConnector[data.serverAddress].getUserBalanceInfo(data.roomName)
          updatedData = { ...data, ...response }
        }
      } catch (e) {
        console.log(e)
        updatedData = { ...data, minBuyIn: undefined, maxBuyIn: undefined, balance: undefined }
      }
      const { smallBlind, bigBlind, tableId } = data

      setData({
        ...data,
        smallBlind,
        bigBlind,
        tableId,
      })

      loaderHide()
      updateModalUI(updatedData)
    }

    const hide = (handleModal = true) => {
      StatusBar.setHidden(true)
      Keyboard.dismiss()
      zoomGameBuyIn.current && zoomGameBuyIn.current.hide()
      handleModal && props.handleBuyInModal()
    }

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <ZoomModalBuyInComponent
        ref={zoomGameBuyIn}
        smallBlind={data.bigBlind}
        bigBlind={data.smallBlind}
        gameId={data.gameId || 1} // gameId not coming in response
        onModalHide={hide}
        onPress={props.onPress}
        isLoading={props.isLoading}
        buyInData={buyInData}
        loaderRef={loaderRef}
        loaderContainerRef={loaderContainerRef}
        handleBuyInData={handleBuyIndata}
      />
    )
  },
  { forwardRef: true },
)
