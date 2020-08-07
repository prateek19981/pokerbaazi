import React, { FunctionComponent as Component, memo, useCallback, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native'
// import { useNavigation } from "@react-navigation/native"
import Modal from 'react-native-modal'
// import { useStores } from "../models"
import { styles } from './modal-topup.styles'
import { RangeSlider } from '../../../app/components/range-slider/range-slider'
import { debounce } from 'lodash'
import { colors } from '../../../app/theme'

interface ModalTopUpProps {
  balance?: string
  title?: string
  visible: boolean
  toggleModal: () => void
}

const maxValue = 50000
const maxValueStr = '50000'
const minValue = 5000
const minValueStr = '5000'
const minBuyin = 200
const maxBuyin = 400
const sliderThumb = require('./assets/thumb-slilder-gameplay.png')
const imageUri = Image.resolveAssetSource(sliderThumb)

export const ModalTopup: Component<ModalTopUpProps> = memo(({ balance = '24.52K', title = '(NLH)', ...props }) => {
    // Pull in one of our MST stores
    // const { someStore, anotherStore } = useStores()
    // OR
    // const rootStore = useStores()

    // Pull in navigation via hook
    // const navigation = useNavigation()
    // All the DOM refs are declared here.
    const gameTableRefs = useRef({
      slider: null,
    }).current

    const [sliderContent, setSliderContent] = useState(minValueStr)

    const sliderReset = () => {
      // setSliderContent(minValueStr)
    }

    const setSliderValue = (value: number) => {
      setSliderContent(value + '')
    }

    const sliderValueHandler = useCallback(
      debounce((value: any) => setSliderValue(value), 200),
      [],
    )

    const changeText = (value: string | any[] | ((prevState: string) => string)) => {
      console.log('Running.....')
      if (value.length < sliderContent.length || /^\d*$/.test(value)) {
        if (value !== '') {
          // gameTableRefs.slider.setLowValue(parseInt(value))
        }
        if (value === maxValueStr) {
          setSliderContent(maxValueStr)
        } else {
          setSliderContent(value)
        }
      }
    }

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
            <View style={styles.TopUpContainer}>
              <Text style={styles.TopUpText}>Top-up to</Text>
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
              {/* <View style={styles.SliderContentContainer}> */}
              {/* <RangeSlider */}
              {/*  ref={ref => (gameTableRefs.slider = ref)} */}
              {/*  style={styles.Slider} */}
              {/*  lineWidth={6} */}
              {/*  min={minValue} */}
              {/*  max={maxValue} */}
              {/*  initialLowValue={minValue} */}
              {/*  initialHighValue={maxValue} */}
              {/*  step={maxBuyin} */}
              {/*  selectionColor={'#EF9F42'} */}
              {/*  blankColor={'#272727'} */}
              {/*  image={true} */}
              {/*  imagePath={imageUri.uri} */}
              {/*  onValueChanged={(low: any, high: any, fromUser: any) => { */}
              {/*    sliderValueHandler(high, low) */}
              {/*  }} */}
              {/* /> */}
              <RangeSlider
                horizontal={true}
                type={'value'}
                sliderMin={minValue}
                sliderMax={maxValue}
                step={maxBuyin}
                handleSize={20}
                barWidth={10}
                snapping={true}
                activeColor={'#272727'}
                inActiveColor={'#EF9F42'}
                value={+sliderContent}
                onValueChange={(value: any) => {
                  sliderValueHandler(value)
                }}
              />
              {/* </View> */}
              <View style={styles.BuyInLabelContainer}>
                <Text style={styles.BuyInLabel}>{minValue}</Text>
                <Text style={styles.BuyInLabel}>{maxValue}</Text>
              </View>
            </View>

            <View style={styles.TopUpButtonContainer}>
              <TouchableOpacity
                activeOpacity={0.3}
                style={styles.TopUpButton}
                onPress={sliderReset}
              >
                <Text style={styles.TopUpButtonText}>Top-up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    )
  })
