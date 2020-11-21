import { RangeSlider, SwipeModal } from '@components'
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-topup.styles'
import { convertNumberToCommasKLC } from '@utils'
import { colors } from '@theme'
import React, { forwardRef, FunctionComponent as Component, memo, useImperativeHandle, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

const sliderThumb = require('./assets/thumb-slilder-gameplay.png')
const chips = require('./assets/chips.png')

Image.resolveAssetSource(sliderThumb)

interface PokerModalTopUpProps {
  overrideTopUp: () => void
  onPressTopUp: (arg) => void
  gameBigBlind: number
  gameSmallBlind: number
  gameTitle: string
}

const activeOpacity = 0.6

export const PokerModalTopupComponent = memo(
  forwardRef((props: PokerModalTopUpProps, ref) => {
    const { overrideTopUp, onPressTopUp, gameBigBlind, gameSmallBlind, gameTitle } = props

    const store = useStores()
    const navigation = useNavigation()
    const table = store.PokerTables.getActiveTable()

    const topUpRef = useRef(null)
    const inputRef = useRef<TextInput>(null)
    const topUpMessageRef = useRef<TextInput>(null)
    const sliderRef = useRef(null)

    const loadingTrueRef = useRef<View>(null)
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
        loadingTrueRef.current.setNativeProps({ display: 'flex' })
        errorFalseRef.current.setNativeProps({ display: 'none' })
        errorTrueRef.current.setNativeProps({ display: 'none' })
        errorStatusRef.current.setNativeProps({ display: 'none' })
      } else {
        loadingTrueRef.current.setNativeProps({ display: 'none' })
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

    useImperativeHandle(ref, () => ({
      show: topUpRef.current.show,
      hide: topUpRef.current.hide,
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

      // if (/^\d*$/.test(value) && value.length && value.length <= String(topUpData.maxBuyIn).length) {
      //   value = value.replace(/\s/g, '')
      //   setSliderContent(value)
      //   setSliderValue(value)
      //   value.length && sliderRef.current.setValue(parseInt(value))
      // } else {
      //   value = value.replace(/[^0-9]/g, '')
      //   setSliderContent(value)
      //   setSliderValue(value)
      //   value.length && sliderRef.current.setValue(parseInt(value))
      // }
    }

    const closeModal = () => {
      store.PokerTables.setShowTopup(false)
      setSliderContent(topUpData.maxBuyIn)
      sliderRef.current && sliderRef.current.setValue(topUpData.maxBuyIn)
    }

    return (
      <SwipeModal
        ref={topUpRef}
        onBackdropPress={closeModal}
        onModalHide={closeModal}
        showHeader={false}
        animationOffset={-500}
        containerStyle={styles.SwipeModalWrapper}
      >
        <View style={styles.Container}>
          <View ref={errorFalseRef}>
            <View style={styles.Header}>
              <View style={styles.Nodge} />
              <View style={styles.TitleContainer}>
                <Image source={chips} />
                <Text style={styles.Title}>
                  {gameSmallBlind}/{gameBigBlind}
                  ({gameTitle})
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
                />
              </View>
              <View style={styles.SliderContainer}>
                <RangeSlider
                  ref={sliderRef}
                  horizontal={true}
                  type={'value'}
                  // sliderMin={topUpData.minBuyIn || 0}
                  // sliderMax={topUpData.maxBuyIn || 1}
                  step={gameBigBlind || 1}
                  handleSize={20}
                  barWidth={10}
                  snapping={true}
                  activeColor={colors.palette.black27}
                  inActiveColor={colors.palette.yellow42}
                  value={+topUpData.sliderContent}
                  onValueChange={setSliderValue}
                  debounceDelay={16}
                />
                <View style={styles.BuyInLabelContainer}>
                  <TextInput ref={minBuyInText} style={styles.BuyInLabel} editable={false} pointerEvents={'none'} />
                  <TextInput ref={maxBuyInText} style={styles.BuyInLabel} editable={false} pointerEvents={'none'} />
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
          <View ref={loadingTrueRef} style={styles.LoaderContainer}>
            <ActivityIndicator size="large" />
          </View>
        </View>
      </SwipeModal>
    )
  }),
)
