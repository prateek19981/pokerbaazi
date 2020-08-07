import React, {
  FunctionComponent as Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  memo,
} from 'react'
import { observer } from 'mobx-react-lite'
import { ViewStyle, View, Text, Image, TouchableOpacity, TextInput } from 'react-native'
// import { useNavigation } from "@react-navigation/native"
// import { useStores } from "../models"
import { styles } from './modal-tournament-rebuy.styles'
import { RangeSlider } from '../../../app/components/range-slider/range-slider'
import { debounce } from 'lodash'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
// import { Color } from '../../../app/utils/colors'
import ReBuyIcon from './assets/auto-re-buy-icon.svg'
import InfoIcon from './assets/InfoIcon.svg'
import Modal from 'react-native-modal'
import { colors } from '../../../app/theme'

interface ModalTournamentRebuyProps {
  balance?: string
  title?: string
  visible: boolean
  toggleModal: () => void
}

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

const maxValue = 50000
const maxValueStr = '50000'
const minValue = 5000
const minValueStr = '5000'
const minBuyin = 200
const maxBuyin = 400
const sliderThumb = require('./assets/thumb-slilder-gameplay.png')
const imageUri = Image.resolveAssetSource(sliderThumb)

export const ModalTournamentRebuy: Component<ModalTournamentRebuyProps> = memo(({ balance = '24.52K', title = '(NLH)', ...props }) => {
  // observer(function TournamentRebuyModal({ balance = '24.52K', title = '(NLH)', ...props }) {
    // Pull in one of our MST stores
    // const { someStore, anotherStore } = useStores()
    // OR
    // const rootStore = useStores()

    // Pull in navigation via hook
    // const navigation = useNavigation()
    const gameTableRefs = useRef({
      slider: null,
    }).current

    const [sliderContent, setSliderContent] = useState(minValueStr)
    const [progressPercents, setProgressPercents] = useState(0)
    const [itemsList, setActiveItems] = useState(items)

    useEffect(() => {
      let timeout
      if (progressPercents / 5 < 20) {
        timeout = setTimeout(function() {
          setProgressPercents(prevState => prevState + 5)
        }, 1000)
      }

      return () => {
        clearTimeout(timeout)
      }
    }, [progressPercents])

    const sliderReset = () => {
      // setSliderContent(minValueStr)
    }

    const setSliderValue = (high: number, low: number) => {
      setSliderContent(low + '')
    }

    const sliderValueHandler = useCallback(
      debounce((high: any, low: any) => setSliderValue(high, low), 200),
      [],
    )

    const updateActiveItems = index => {
      const copyList = [...itemsList]
      copyList[index].isActive = !itemsList[index].isActive
      setActiveItems(copyList)
    }

    const changeText = (value: string | any[] | ((prevState: string) => string)) => {
      console.log('Running.....')
      if (value.length < sliderContent.length || /^\d*$/.test(value)) {
        if (value !== '') {
          gameTableRefs.slider.setLowValue(parseInt(value))
        }
        if (value === maxValueStr) {
          setSliderContent(maxValueStr)
        } else {
          setSliderContent(value)
        }
      }
    }

    // @ts-ignore
    return (
      <Modal
        backdropColor={colors.palette.black_90}
        useNativeDriver={false}
        isVisible={props.visible}
        backdropOpacity={1}
        backdropTransitionOutTiming={0}
        swipeDirection={['down']}
        // swipeThreshold={100}
        scrollOffset={10}
        propagateSwipe={true}
        hideModalContentWhileAnimating={true}
        onSwipeComplete={() => {
          props.toggleModal()
        }}
        onBackdropPress={() => {
          props.toggleModal()
        }}
        style={styles.Modal}
      >
        <View style={styles.Wrapper}>
          <View style={styles.Header}>
            <View style={styles.Nodge} />
            <View style={styles.TitleContainer}>
              <Image source={require('./assets/chips/Chips.png')} />
              <Text style={styles.Title}>
                {minBuyin}/{maxBuyin}
                {title}
              </Text>
            </View>
          </View>
          <View style={styles.Container}>
            <View style={styles.AddCashProgressContainer}>
              <View style={styles.AddCashBalanceContainer}>
                <View style={styles.BalanceContainer}>
                  <Text style={styles.Balance}>Balance : </Text>
                  <Text style={[styles.Balance, { fontSize: 17 }]}>{balance}</Text>
                </View>
                <View style={styles.AddCashContainer}>
                  <TouchableOpacity activeOpacity={0.3} style={styles.AddCashButton}>
                    <Text style={styles.SmallText}>ADD CASH</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View>
                <AnimatedCircularProgress
                  rotation={0}
                  size={40}
                  width={2}
                  fill={progressPercents}
                  tintColor={colors.palette.blue_06}
                  backgroundColor={colors.palette.black_a1a}
                  children={() => <Text style={styles.progressNumber}>{progressPercents / 5}</Text>}
                />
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
              {/*<View style={styles.SliderContentContainer}>*/}
                {/*<RangeSlider*/}
                {/*  ref={ref => (gameTableRefs.slider = ref)}*/}
                {/*  style={styles.Slider}*/}
                {/*  lineWidth={6}*/}
                {/*  min={minValue}*/}
                {/*  max={maxValue}*/}
                {/*  initialLowValue={minValue}*/}
                {/*  initialHighValue={maxValue}*/}
                {/*  step={maxBuyin}*/}
                {/*  selectionColor={'#EF9F42'}*/}
                {/*  blankColor={'#272727'}*/}
                {/*  image={true}*/}
                {/*  imagePath={imageUri.uri}*/}
                {/*  onValueChanged={(low: any, high: any, fromUser: any) => {*/}
                {/*    sliderValueHandler(high, low)*/}
                {/*  }}*/}
                {/*/>*/}
                <RangeSlider
                  horizontal={true}
                  type={'value'}
                  sliderMin={0}
                  sliderMax={5}
                  step={1}
                  handleSize={20}
                  barWidth={10}
                  snapping={true}
                />
              {/*</View>*/}
              <View style={styles.BuyInLabelContainer}>
                <Text style={styles.BuyInLabel}>{minValue}</Text>
                <Text style={styles.BuyInLabel}>{maxValue}</Text>
              </View>
            </View>
            <View style={styles.AutoButtonContainer}>
              {itemsList.map((item, index) => {
                return (
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => updateActiveItems(index)}
                    key={`item-${index}`}
                    style={[
                      styles.AutoButton,
                      item.isActive ? styles.AutoButtonShadow : null,
                      {
                        borderColor: item.isActive ? colors.palette.blue_06 : colors.palette.black_24,
                        backgroundColor: item.isActive ? colors.palette.blue_48 : colors.palette.black_24,
                      },
                    ]}
                  >
                    <Image
                      style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                      source={require('./assets/checkbox-icon.png')}
                    />
                    <Text style={styles.AutoButtonLabel}>{item.name}</Text>
                    <InfoIcon style={{ position: 'absolute', top: -22, right: -2 }} />
                  </TouchableOpacity>
                )
              })}
            </View>
            <View style={styles.TopUpButtonContainer}>
              <TouchableOpacity
                activeOpacity={0.3}
                style={styles.TopUpButton}
                onPress={sliderReset}
              >
                <Text style={styles.TopUpButtonText}>Buy-in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    )
  })
