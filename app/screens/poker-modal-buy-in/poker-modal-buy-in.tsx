import React, { FunctionComponent as Component, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-buy-in.styles'
import { RangeSlider, SwipeModal } from '@components'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@utils'
import { observer } from 'mobx-react-lite'
import { Button } from 'react-native-elements'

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

export const PokerModalBuyIn: Component = observer(() => {
  const [isLoading, setIsLoading] = useState<boolean>(true) // TODO: Remaining

  const sliderContent = useRef<string>('0')

  const timer = useRef(null)
  const countDownRef = useRef<TextInput>(null)
  const inputRef = useRef<TextInput>(null)
  const buyInRef = useRef(null)
  const sliderRef = useRef(null)

  const itemsList = useRef(items)
  const cardViewRef = useRef<Array<TouchableOpacity>>([]).current
  const checkBoxRef = useRef<Array<Image>>([]).current

  const store = useStores()
  const navigation = useNavigation()
  const table = store.PokerTables.getActiveTable()
  const { minBuyIn, maxBuyIn, balance, reserveTimer, smallBlind, bigBlind, reserveSeatActionMessage = '' } = table || {}
  const isVisible = store.PokerModals.showBuyIn.isVisible

  const resetTimer = useRef(() => {
    countDownRef.current && countDownRef.current.setNativeProps({ text: '0' })
    timer.current && clearInterval(timer.current)
    store.PokerModals.showBuyIn.isVisible && store.PokerModals.setShowBuyIn({ isVisible: false })
  }).current

  const setSliderValue = useRef((value: number) => {
    if (inputRef.current && sliderContent.current) {
      sliderContent.current = `${value}`
      inputRef.current.setNativeProps({ text: `${value}` })
    }
  }).current

  const closeModal = async () => {
    if (table && reserveTimer) {
      resetTimer()
      await table.reserveSeat(store.PokerModals.showBuyIn.seatId, false)
    }
  }

  const updateActiveItems = index => {
    const copyList = [...itemsList.current]
    copyList[index].isActive = !itemsList.current[index].isActive

    const tintColor = copyList[index].isActive ? colors.palette.blue : colors.palette.grey57
    const borderColor = copyList[index].isActive ? colors.palette.blue06 : colors.palette.black24
    const backgroundColor = copyList[index].isActive ? colors.palette.blue48 : colors.palette.black24

    cardViewRef[index] && cardViewRef[index].setNativeProps({ style: { borderColor, backgroundColor } })
    checkBoxRef[index] && checkBoxRef[index].setNativeProps({ style: { tintColor } })

    itemsList.current = copyList
  }

  const changeText = (value: string | any | ((prevState: string) => string)) => {
    if (value.length < sliderContent.current.length || /^\d*$/.test(value)) {
      if (value >= `${table.maxBuyIn}`) {
        sliderContent.current = `${table.maxBuyIn}`
        inputRef.current && inputRef.current.setNativeProps({ text: `${table.maxBuyIn}` })
        sliderRef.current && sliderRef.current.setValue(table.maxBuyIn)
      } else {
        sliderContent.current = value
        inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
        sliderRef.current && sliderRef.current.setValue(value)
      }
    }
  }

  const onPressBuyIn = async () => {
    try {
      await table.joinGame(store.PokerModals.showBuyIn.seatId, +sliderContent.current, itemsList.current[1].isActive)
      resetTimer()
    } catch (error) {
      console.error('Error at joinPlayerHandler: ', error)
    }
  }

  useEffect(() => {
    if (buyInRef.current) {
      isVisible ? buyInRef.current.show() : buyInRef.current.hide()
    }
  }, [isVisible])

  useEffect(() => {
    if (isVisible && reserveTimer && !isLoading) {
      let count = reserveTimer
      countDownRef.current && countDownRef.current.setNativeProps({ text: `${count}` })

      timer.current = setInterval(() => {
        if (count > 0) {
          countDownRef.current && countDownRef.current.setNativeProps({ text: `${count--}` })
        } else {
          resetTimer()
        }
      }, 1000)
    }
  }, [isVisible, isLoading, reserveTimer])

  useEffect(() => {
    if (reserveTimer || reserveSeatActionMessage) {
      sliderContent.current = `${maxBuyIn}`
      console.log('', inputRef.current)
      inputRef.current && inputRef.current.setNativeProps({ text: `${maxBuyIn}` })
      setIsLoading(false)
    }
  }, [reserveTimer, reserveSeatActionMessage, maxBuyIn, setSliderValue, isLoading])

  useEffect(() => {
    (async () => {
      if (isVisible) {
        setIsLoading(true)
        await table.reserveSeat(store.PokerModals.showBuyIn.seatId, true)
      } else {
        resetTimer()
      }
    })()
  }, [isVisible, store.PokerModals, table])

  useEffect(() => {
    return () => {
      resetTimer()
    }
  }, [resetTimer])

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
        {isLoading ? (
          <View style={[styles.Container, styles.LoaderContainer]}>
            <ActivityIndicator size="large" />
          </View>
        ) : reserveTimer ? (
          <View>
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
                    <Text style={[styles.Balance, styles.fs17]}>{convertNumberToCommasKLC(balance)}</Text>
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
                    rotation={0}
                    size={40}
                    width={2}
                    fill={reserveTimer ? (+15 / reserveTimer) * 100 : 100}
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
                  // value={sliderContent}
                />
              </View>
              <View style={styles.SliderContainer}>
                <RangeSlider
                  ref={sliderRef}
                  horizontal={true}
                  type={'value'}
                  sliderMin={minBuyIn || 0}
                  sliderMax={maxBuyIn || 1}
                  step={bigBlind || 1}
                  handleSize={20}
                  barWidth={10}
                  snapping={true}
                  activeColor={colors.palette.black27}
                  inActiveColor={colors.palette.yellow42}
                  value={+sliderContent.current || 1}
                  onValueChange={setSliderValue}
                  debounceDelay={16}
                />
                <View style={styles.BuyInLabelContainer}>
                  <Text style={styles.BuyInLabel}>{minBuyIn}</Text>
                  <Text style={styles.BuyInLabel}>{maxBuyIn}</Text>
                </View>
              </View>
              <View style={styles.AutoButtonContainer}>
                {itemsList.current.map((item, index) => {
                  return (
                    <TouchableOpacity
                      ref={ref => {
                        cardViewRef[index] = ref
                      }}
                      // isTouchable={true}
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
        ) : (
          <View style={styles.ErrorMessageContainer}>
            <Text style={styles.Message}>
              Message : {reserveSeatActionMessage || 'Cannot reserve seat on the table!'}
            </Text>
            <Button
              title={'OK'}
              onPress={() => {
                store.PokerModals.setShowBuyIn({ isVisible: false })
              }}
            />
          </View>
        )}
      </View>
    </SwipeModal>
  )
})
