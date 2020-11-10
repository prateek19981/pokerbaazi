import { RangeSlider, SwipeModal } from '@components'
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-topup.styles'
import { convertNumberToCommasKLC } from '@utils'
import { colors } from '@theme'
import React, { forwardRef, FunctionComponent as Component, memo, useImperativeHandle, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { translate } from '../../i18n'

const sliderThumb = require('./assets/thumb-slilder-gameplay.png')
const chips = require('./assets/chips.png')

Image.resolveAssetSource(sliderThumb)

interface PokerModalTopUpProps {
  overrideTopUp: () => void
  onPressTopUp: (arg) => void
}

const activeOpacity = 0.6

export const PokerModalTopupComponent = memo(
  forwardRef((props: PokerModalTopUpProps, ref) => {
    const { overrideTopUp, onPressTopUp } = props

    const store = useStores()
    const navigation = useNavigation()
    const table = store.PokerTables.getActiveTable()
    const { smallBlind, bigBlind } = table || {}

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
      topUpLoad: false,
      sliderContent: '',
      topUpMessageStatus: 0,
    }).current

    const setTopUpAvailabilityMessage = useRef(msg => {
      topUpMessageRef.current.setNativeProps({ text: msg })
    }).current

    const setTopUpLoad = useRef(value => {
      topUpData.topUpLoad = value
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
        if (topUpData.topUpLoad) {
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

    const changeText = (value: string | any | ((prevState: string) => string)) => {
      if (value.length < topUpData.sliderContent.toString().length || /^\d*$/.test(value)) {
        if (+value >= maxBuyInRef.current) {
          setSliderContent(maxBuyInRef.current)
          inputRef.current && inputRef.current.setNativeProps({ text: `${topUpData.maxBuyIn}` })
          sliderRef.current && sliderRef.current.setValue(topUpData.maxBuyIn)
        } else {
          setSliderContent(value)
          inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
          sliderRef.current && sliderRef.current.setValue(value)
        }
      }
    }

    const setSliderValue = (value: number) => {
      inputRef.current && inputRef.current.setNativeProps({ text: `${value}` })
    }

    const closeModal = () => {
      store.PokerModals.setShowTopup(false)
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
                  {smallBlind}/{bigBlind}
                  ({translate(`gameVariants.variant-${table.gameId}`).toUpperCase()})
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
                  // sliderMin={topUpData.minBuyIn || 0}
                  // sliderMax={topUpData.maxBuyIn || 1}
                  step={bigBlind}
                  handleSize={20}
                  barWidth={10}
                  snapping={true}
                  activeColor={colors.palette.black27}
                  inActiveColor={colors.palette.yellow42}
                  value={parseInt(topUpData.sliderContent)}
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
                  onPress={() => onPressTopUp(parseInt(topUpData.sliderContent))}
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
                  store.PokerModals.setShowTopup(false)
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
