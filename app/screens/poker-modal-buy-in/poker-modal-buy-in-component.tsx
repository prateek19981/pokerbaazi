import { RangeSlider, SwipeModal } from '@components'
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-buy-in.styles'
import { convertNumberToCommasKLC } from '@utils'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { colors, Icon } from '@theme'
import { Button } from 'react-native-elements'
import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'

const chips = require('./assets/chips.png')
const checkboxIcon = require('./assets/checkbox-icon.png')

const items = [
  {
    name: 'Auto Top-up',
    isActive: false,
  },
  {
    name: 'Auto Re-buy',
    isActive: false,
  },
]

interface PokerModalBuyInProps {
  resetTimer: () => void
  unReserveSeat: () => Promise<void>
  joinGame: (arg1, arg2) => Promise<void>
}

export const PokerModalBuyInComponent = memo(
  forwardRef((props: PokerModalBuyInProps, ref) => {
    const { resetTimer, unReserveSeat, joinGame } = props
    const store = useStores()
    const navigation = useNavigation()

    const table = store.PokerTables.getActiveTable()
    const { smallBlind, bigBlind } = table || {}

    const buyInData = useRef({
      minBuyIn: 0,
      maxBuyIn: 0,
      sliderContent: '0',
      reserveSeatActionMessage: '',
      reserveTimer: 0,
      itemsList: items,
    }).current

    const loadingTrueRef = useRef<View>(null)
    const circularProgressRef = useRef<AnimatedCircularProgress>(null)
    const errorTrueRef = useRef<View>(null)
    const errorFalseRef = useRef<View>(null)

    const buyInRef = useRef(null)

    const countDownRef = useRef<TextInput>(null)
    const inputRef = useRef<TextInput>(null)
    const reserveSeatMsgRef = useRef<TextInput>(null)
    const balanceTextRef = useRef<TextInput>(null)

    const sliderRef = useRef(null)
    const maxBuyInRef = useRef(null)

    const minBuyInText = useRef<TextInput>(null)
    const maxBuyInText = useRef<TextInput>(null)

    const cardViewRef = useRef<Array<TouchableOpacity>>([]).current
    const checkBoxRef = useRef<Array<Image>>([]).current

    const setCountDown = useRef(value => {
      countDownRef.current && countDownRef.current.setNativeProps({ text: `${value}` })
      circularProgressRef.current.animate(100 * value / buyInData.reserveTimer, 500)
    }).current

    const setBuyInInput = useRef(value => {
      inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
    }).current

    const setMaxBuyIn = useRef(value => {
      maxBuyInRef.current = value
    }).current

    const setSliderContent = useRef(value => {
      buyInData.sliderContent = `${value}`
    }).current

    const setReserveTimer = useRef(value => {
      buyInData.reserveTimer = value
    }).current

    const setReserveSeatMessage = useRef(msg => {
      buyInData.reserveSeatActionMessage = `${msg}`
      reserveSeatMsgRef.current.setNativeProps({ text: `Message: ${msg}` })
    }).current

    const setIsLoading = useRef(loading => {
      if (loading) {
        loadingTrueRef.current.setNativeProps({ display: 'flex' })
        errorFalseRef.current.setNativeProps({ display: 'none' })
        errorTrueRef.current.setNativeProps({ display: 'none' })
      } else {
        loadingTrueRef.current.setNativeProps({ display: 'none' })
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

    const setBuyInData = useRef((minBuyIn, maxBuyIn) => {
      buyInData.minBuyIn = minBuyIn
      buyInData.maxBuyIn = maxBuyIn
      setSliderContent(maxBuyIn)
      sliderRef.current.setValue(maxBuyIn)
      sliderRef.current.setSliderRange(minBuyIn, maxBuyIn)
    }).current

    const setBalance = useRef(balance => {
      balanceTextRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(balance)}` })
    }).current

    useImperativeHandle(ref, () => ({
      show: buyInRef.current.show,
      hide: buyInRef.current.hide,
      setCountDown,
      setBuyInInput,
      setMaxBuyIn,
      setSliderContent,
      setReserveSeatMessage,
      setIsLoading,
      setMinBuyInRef,
      setMaxBuyInRef,
      setReserveTimer,
      setBuyInData,
      setBalance,
    }))

    const setSliderValue = useRef((value: number) => {
      if (inputRef.current && buyInData.sliderContent) {
        setSliderContent(value)
        inputRef.current.setNativeProps({ text: `${value}` })
      }
    }).current

    const updateActiveItems = index => {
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
      if (value.length < buyInData.sliderContent.length || /^\d*$/.test(value)) {
        if (value >= `${maxBuyInRef.current}`) {
          setSliderContent(`${maxBuyInRef.current}`)
          setBuyInInput(maxBuyInRef.current)
          sliderRef.current && sliderRef.current.setValue(maxBuyInRef.current)
        } else {
          setSliderContent(value)
          setBuyInInput(value)
          sliderRef.current && sliderRef.current.setValue(value)
        }
      }
    }

    const onPressBuyIn = async () => {
      try {
        console.log('slider content', buyInData.minBuyIn)

        if (+buyInData.sliderContent ! > buyInData.maxBuyIn && +buyInData.sliderContent ! < buyInData.minBuyIn) {
          await joinGame(+buyInData.sliderContent, buyInData.itemsList[1].isActive)
          resetTimer()
        }
        else {
          console.error("Please input a value in range")
        }
      } catch (error) {
        console.error('Error at joinPlayerHandler: ', error)
      }
    }

    const closeModal = async () => {
      if (table && buyInData.reserveTimer) {
        resetTimer()
        await unReserveSeat()
      }
    }

    return (
      <SwipeModal
        ref={buyInRef}
        onBackdropPress={closeModal}
        onModalHide={closeModal}
        showHeader={false}
        animationOffset={-500}
        containerStyle={{ justifyContent: 'flex-end' }}
      >
        <View style={styles.Container}>
          <View ref={loadingTrueRef} style={[styles.Container, styles.LoaderContainer]}>
            <ActivityIndicator size="large" />
          </View>
          <View ref={errorFalseRef}>
            <View style={styles.Header}>
              <View style={styles.Nodge} />
              <View style={styles.TitleContainer}>
                <Image source={chips} />
                <Text style={styles.Title}>
                  {smallBlind}/{bigBlind}
                  (NLH)
                </Text>
              </View>
            </View>
            <View style={styles.ContentContainer}>
              <View style={styles.AddCashProgressContainer}>
                <View>
                  <View style={styles.BalanceContainer}>
                    <Text style={styles.Balance}>Balance : </Text>
                    <TextInput
                      ref={balanceTextRef}
                      style={[styles.Balance, styles.fs17]}
                      editable={false}
                      pointerEvents={'none'}
                    />
                  </View>
                  <View style={styles.AddCashContainer}>
                    <TouchableOpacity
                      activeOpacity={0.3}
                      style={styles.AddCashButton}
                      onPress={() => {
                        resetTimer()
                        navigation.navigate('CashierAddCash', { goBackRoute: 'Table Modals' })
                      }}
                    >
                      <Text style={styles.SmallText}>ADD CASH</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={{ height: 40 }}>
                  <AnimatedCircularProgress
                    ref = {circularProgressRef}
                    rotation={0}
                    size={40}
                    width={2}
                    fill={100}
                    prefill={100}
                    tintColor={colors.palette.blue06}
                    backgroundColor={colors.palette.black}
                  />
                  <TextInput ref={countDownRef} style={styles.ProgressNumber} pointerEvents={'none'} editable={false} />
                </View>
              </View>
              <View style={styles.TopUpContainer}>
                <Text style={styles.TopUpText}>Buy-in</Text>
                <TextInput
                  ref={inputRef}
                  style={styles.TopUpInput}
                  onChangeText={text => changeText(text)}
                  keyboardType="number-pad"
                  maxLength={5}
                  returnKeyType={'done'}
                />
              </View>
              <View style={styles.SliderContainer}>
                <RangeSlider
                  ref={sliderRef}
                  horizontal={true}
                  type={'value'}
                  sliderMin={buyInData.minBuyIn}
                  sliderMax={buyInData.maxBuyIn}
                  step={bigBlind || 1}
                  handleSize={20}
                  barWidth={10}
                  snapping={true}
                  activeColor={colors.palette.black27}
                  inActiveColor={colors.palette.yellow42}
                  value={+buyInData.sliderContent}
                  onValueChange={setSliderValue}
                  debounceDelay={16}
                />
                <View style={styles.BuyInLabelContainer}>
                  <TextInput ref={minBuyInText} style={styles.BuyInLabel} editable={false} pointerEvents={'none'} />
                  <TextInput ref={maxBuyInText} style={styles.BuyInLabel} editable={false} pointerEvents={'none'} />
                </View>
              </View>
              <View style={styles.AutoButtonContainer}>
                {buyInData.itemsList.map((item, index) => {
                  return (
                    <TouchableOpacity
                      ref={ref => {
                        cardViewRef[index] = ref
                      }}
                      onPress={() => updateActiveItems(index)}
                      key={`item-${index}`}
                      style={[
                        styles.AutoButton,
                        item.isActive ? styles.BorderColorActive : styles.BorderColorInActive,
                        item.isActive ? styles.BGActiveColor : styles.BGInActiveColor,
                      ]}
                    >
                      <Image
                        ref={ref => {
                          checkBoxRef[index] = ref
                        }}
                        style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                        source={checkboxIcon}
                      />
                      <Text style={styles.AutoButtonLabel}>{item.name}</Text>
                      <Icon name={'info-icon-big'} color={colors.palette.white} size={20} style={styles.InfoIcon} />
                    </TouchableOpacity>
                  )
                })}
              </View>
              <View style={styles.TopUpButtonContainer}>
                <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={onPressBuyIn}>
                  <Text style={styles.TopUpButtonText}>Buy-in</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View ref={errorTrueRef} style={styles.ErrorMessageContainer}>
            <TextInput ref={reserveSeatMsgRef} style={styles.Message} editable={false} pointerEvents={'none'} />
            <Button
              title={'OK'}
              onPress={() => {
                store.PokerModals.setShowBuyIn({ isVisible: false })
              }}
            />
          </View>
        </View>
      </SwipeModal>
    )
  }),
)
