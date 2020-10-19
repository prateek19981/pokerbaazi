import React, { FunctionComponent as Component, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-topup.styles'
import { RangeSlider, SwipeModal } from '@components'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { convertNumberToCommasKLC } from '@utils'

const sliderThumb = require('./assets/thumb-slilder-gameplay.png')
const chips = require('./assets/chips.png')

Image.resolveAssetSource(sliderThumb)

export const PokerModalTopup: Component = observer(() => {
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const navigation = useNavigation()
  const store = useStores()

  const topUpRef = useRef(null)
  const inputRef = useRef<TextInput>(null)
  const sliderContent = useRef<string>('0')
  const sliderRef = useRef(null)

  const table = store.PokerTables.getActiveTable()
  const { topUpLoad, balance, minBuyIn, maxBuyIn, bigBlind, topUpAvailabilityMessage, topUpMessageStatus } = table || {}
  const isVisible = store.PokerModals.showTopup

  useEffect(() => {
    if (topUpLoad !== undefined && maxBuyIn) {
      sliderContent.current = `${maxBuyIn}`
      inputRef.current && inputRef.current.setNativeProps({ text: `${maxBuyIn}` })
      setIsLoading(false)
    }
  }, [maxBuyIn, topUpLoad, isLoading])

  const onPressTopUp = async () => {
    await table.topUpUserChips(+sliderContent.current)
    store.PokerModals.showTopup && store.PokerModals.setShowTopup(false)
  }

  const setSliderValue = (value: number) => {
    inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
  }

  const changeText = (value: string | any | ((prevState: string) => string)) => {
    if (value.length < sliderContent.current.toString().length || /^\d*$/.test(value)) {
      if (+value >= maxBuyIn) {
        sliderContent.current = `${maxBuyIn}`
        inputRef.current && inputRef.current.setNativeProps({ text: `${maxBuyIn}` })
        sliderRef.current && sliderRef.current.setValue(table.maxBuyIn)
      } else {
        sliderContent.current = value
        inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
        sliderRef.current && sliderRef.current.setValue(value)
      }
    }
  }

  useEffect(() => {
    if (topUpRef.current) {
      isVisible ? topUpRef.current.show() : topUpRef.current.hide()
    }
  }, [isVisible])

  useEffect(() => {
    if (store.PokerModals.showTopup && table) {
      table.getUserTopUpAvailability(0)
    }
  }, [table, store.PokerModals.showTopup])

  const overrideTopUp = () => {
    table.getUserTopUpAvailability(1)
  }

  return (
    <SwipeModal
      ref={topUpRef}
      onBackdropPress={() => {
        store.PokerModals.setShowTopup(false)
      }}
      onModalHide={() => {
        store.PokerModals.setShowTopup(false)
      }}
      showHeader={false}
      animationOffset={-500}
      containerStyle={{ justifyContent: 'flex-end' }}
    >
      <View style={styles.Container}>
        {!isLoading ? (
          topUpLoad ? (
            <View>
              <View style={styles.Header}>
                <View style={styles.Nodge} />
                <View style={styles.TitleContainer}>
                  <Image source={chips} />
                  <Text style={styles.Title}>
                    {minBuyIn}/{maxBuyIn}
                    (NLH)
                  </Text>
                </View>
              </View>
              <View style={styles.ContentContainer}>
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
                        store.PokerModals.showTopup && store.PokerModals.setShowTopup(false)
                        navigation.navigate('CashierAddCash', { goBackRoute: 'Table Modals' })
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
                  />
                </View>
                <View style={styles.SliderContainer}>
                  <RangeSlider
                    ref={sliderRef}
                    horizontal={true}
                    type={'value'}
                    sliderMin={minBuyIn}
                    sliderMax={maxBuyIn}
                    step={bigBlind}
                    handleSize={20}
                    barWidth={10}
                    snapping={true}
                    activeColor={colors.palette.black27}
                    inActiveColor={colors.palette.yellow42}
                    value={+sliderContent.current}
                    onValueChange={(value: any) => {
                      setSliderValue(value)
                    }}
                    debounceDelay={16}
                  />
                  <View style={styles.BuyInLabelContainer}>
                    <Text style={styles.BuyInLabel}>{minBuyIn}</Text>
                    <Text style={styles.BuyInLabel}>{maxBuyIn}</Text>
                  </View>
                </View>

                <View style={styles.TopUpButtonContainer}>
                  <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={onPressTopUp}>
                    <Text style={styles.TopUpButtonText}>Top-up</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.AvailabilityMessageContainer}>
              <Text style={styles.AvailabilityMessage}>{topUpAvailabilityMessage}</Text>
              {topUpMessageStatus === 103 ? (
                <View style={styles.TopUpButtonsContainer}>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={overrideTopUp}
                    style={[styles.TopUpButton, { width: 150 }]}
                  >
                    <Text style={styles.TopUpButtonText}>Top-up</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={() => {
                      store.PokerModals.setShowTopup(false)
                    }}
                    style={[styles.TopUpButton, { width: 150 }]}
                  >
                    <Text style={styles.TopUpButtonText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>
          )
        ) : (
          <View style={styles.LoaderContainer}>
            <ActivityIndicator size="large" />
          </View>
        )}
      </View>
    </SwipeModal>
  )
})
