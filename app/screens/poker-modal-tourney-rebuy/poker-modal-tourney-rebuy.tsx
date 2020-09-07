import React, { FunctionComponent as Component, useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-tourney-rebuy.styles'
import { RangeSlider, SwipeModal } from '@components'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { colors, Icon } from '@theme'
import { CardView } from '../../components'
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

export const PokerModalTourneyRebuy: Component = observer(() => {
  const [sliderContent, setSliderContent] = useState('0')
  const [countDown, setCountDown] = useState(0)
  const [itemsList, setActiveItems] = useState(items)
  const [isAutoTopup, setAutoTopup] = useState(false)
  const [isAutoReBuy, setAutoReBuy] = useState(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const timer = useRef(null)
  const store = useStores()
  const navigation = useNavigation()
  const gameTable = store.PokerTableMain.OpenTables[store.PokerTableMain.activeGameTableInfo.tableIndex]
  // TODO: Remove default values after debugging
  const { minBuyIn = 20, maxBuyIn = 200, balance = 10000, reserveTimer = 15, smallBlind = 5, bigBlind = 10, isReserved, reserveSeatActionMessage } =
  gameTable || {}

  const resetTimer = useCallback(() => {
    setCountDown(0)
    timer.current && clearInterval(timer.current)
    store.PokerModals.showBuyIn.isVisible &&
    store.PokerModals.setShowBuyIn({ isVisible: false })
  }, [store.PokerModals])

  const setSliderValue = (value: number) => {
    setSliderContent(value + '')
  }

  const updateActiveItems = index => {
    const copyList = [...itemsList]
    copyList[index].isActive = !itemsList[index].isActive
    setActiveItems(copyList)
  }

  const changeText = (value: string | any | ((prevState: string) => string)) => {
    if (value.length < sliderContent.length || /^\d*$/.test(value)) {
      if (value >= gameTable.maxBuyIn + '') {
        setSliderContent(gameTable.maxBuyIn + '')
      } else {
        setSliderContent(value)
      }
    }
  }

  useEffect(() => {
    if (reserveTimer && !isLoading) {
      let countDown = reserveTimer
      setCountDown(countDown)
      timer.current = setInterval(() => {
        if (countDown > 0) {
          setCountDown(countDown--)
        } else {
          resetTimer()
        }
      }, 1000)
    }
  }, [isLoading, reserveTimer, resetTimer])

  useEffect(() => {
    if (reserveTimer || reserveSeatActionMessage) {
      setSliderValue(maxBuyIn)
      setIsLoading(false)
    }
  }, [reserveTimer, reserveSeatActionMessage, maxBuyIn])

  useEffect(() => {
    if (!store.PokerModals.showBuyIn.isVisible) {
      resetTimer()
    } else {
      const table = store.PokerTableMain.OpenTables[store.PokerTableMain.activeGameTableInfo.tableIndex]
      setIsLoading(false) // TODO : Remove after debugging
      // table.reserveSeat(store.PokerModals.showBuyIn.seatId, true)  // TODO : Uncomment after debugging
    }
  }, [
    store.PokerTableMain.OpenTables,
    store.PokerModals.showBuyIn.isVisible,
    store.PokerModals.showBuyIn.seatId,
    store.PokerTableMain.activeGameTableInfo.tableId,
    store.PokerTableMain.activeGameTableInfo.tableIndex,
    resetTimer,
  ])

  const onPressBuyIn = async () => {
    try {
      // await gameTable.joinGame(
      //   store.PokerModals.showBuyIn.seatId,
      //   +sliderContent,
      //   itemsList[1].isActive,
      // )  // TODO : Uncomment after debugging
      resetTimer()
    } catch (error) {
      console.error('Error at joinPlayerHandler: ', error)
    }
  }

  return (
    <SwipeModal
      isVisible={store.PokerModals.showBuyIn.isVisible}
      onBackdropPress={store.PokerModals.showBuyIn.isVisible && resetTimer}
      onModalHide={store.PokerModals.showBuyIn.isVisible && resetTimer}
      showHeader={false}
      containerStyle={{ justifyContent: 'flex-end' }}
    >
      <View style={styles.Container}>
        {isLoading ? (
          <View style={[styles.Container, styles.LoaderContainer]}>
            <ActivityIndicator size="large"/>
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
                <View style={styles.AddCashBalanceContainer}>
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
                <View>
                  <AnimatedCircularProgress
                    rotation={0}
                    size={40}
                    width={2}
                    fill={reserveTimer ? (countDown / reserveTimer) * 100 : 100}
                    prefill={100}
                    tintColor={colors.palette.blue06}
                    backgroundColor={colors.palette.black}
                  />
                  <Text style={styles.ProgressNumber}>{countDown}</Text>
                </View>
              </View>
              <View style={styles.TopUpContainer}>
                <Text style={styles.TopUpText}>Buy-in</Text>
                <TextInput
                  style={styles.TopUpInput}
                  onChangeText={text => changeText(text)}
                  keyboardType="number-pad"
                  maxLength={5}
                  returnKeyType={'done'}
                  value={sliderContent}
                />
              </View>
              <View style={styles.SliderContainer}>
                <RangeSlider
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
                  value={+sliderContent || 1}
                  onValueChange={setSliderValue}
                  debounceDelay={50}
                />
                <View style={styles.BuyInLabelContainer}>
                  <Text style={styles.BuyInLabel}>{minBuyIn}</Text>
                  <Text style={styles.BuyInLabel}>{maxBuyIn}</Text>
                </View>
              </View>
              <View style={styles.AutoButtonContainer}>
                {itemsList.map((item, index) => {
                  return (
                    <CardView
                      isTouchable={true}
                      onPress={() => updateActiveItems(index)}
                      key={`item-${index}`}
                      style={[
                        styles.AutoButton,
                        item.isActive ? styles.BorderColorActive : styles.BorderColorInActive,
                        item.isActive ? styles.BGActiveColor : styles.BGInActiveColor,
                      ]}
                    >
                      <Image
                        style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                        source={checkboxIcon}
                      />
                      <Text style={styles.AutoButtonLabel}>{item.name}</Text>
                      <Icon name={'info-icon-big'} color={colors.palette.white} size={20} style={styles.InfoIcon} />
                    </CardView>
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
          <View style={{ flex: 1, justifyContent: 'space-evenly', paddingHorizontal: 20 }}>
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
