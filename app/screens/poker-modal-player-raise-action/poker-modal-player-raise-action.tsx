import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, TouchableWithoutFeedback, TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { styles } from './poker-modal-player-raise-action.styles'
import { PokerModalPlayerRaiseActionProps } from './poker-modal-player-raise-action.props'
import { Button, Input } from 'react-native-elements'
import { AudioPlayer } from '@utils'

export const PokerModalPlayerRaiseAction: React.FunctionComponent<PokerModalPlayerRaiseActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, state, onCloseModal } = props

    const raiseActionRef = useRef(null)
    const raiseLabelRef = useRef(null)

    const {
      setRaiseLabelRange,
      validateRaiseValue,
      setRaiseValue,
      onSliderIncrease,
      onSliderDecrease,
      onRaisePresetPress,
      getRaisePresetLabels,
      getRaiseValueFromSliderValue,
      getRaiseSliderValue,
      gameState
    } = state || { }

    const { raiseValue, minRaiseValue, maxRaiseValue, flopState, currentBetAmount } = gameState
    const { gameBigBlind } = table

    const factor = (maxRaiseValue - minRaiseValue) / 1000
    const step = Math.ceil((0.2 * (gameBigBlind || 1)) / factor)

    const setData = useRef((minValue: number, maxValue: number) => {
      setRaiseLabelRange(minValue, maxValue)
    }).current

    const start = useRef((show: boolean) => {
      if (show) {
        raiseActionRef.current.show()
      } else {
        raiseActionRef.current.hide()
      }
    }).current

    const show = useRef(() => { start(true) }).current
    const hide = useRef(() => { start(false) }).current

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const raiseStep = gameBigBlind || 1
    const raisePresetLabels = getRaisePresetLabels()

    const onRaiseRequest = async () => {
      const raiseAmount = validateRaiseValue(raiseValue - currentBetAmount)
      await table.c.gameRaiseAction(raiseAmount)
      start(false)
    }

    const onChangeText = (value) => {

      value = value.replace(/[^0-9]/g, '')
      value = value ? parseInt(value) : ''

      if (value && (value > maxRaiseValue || value === 'All In')) {
        setRaiseValue(maxRaiseValue)
      } else {
        setRaiseValue(value)
      }
    }

    const playSliderSound = () => {
      AudioPlayer.playSound('raiseBar').catch()
    }

    const onSliderValueChange = (value: number) => {
      playSliderSound()
      setRaiseValue(getRaiseValueFromSliderValue(value))
    }

    return (
      <SwipeModal
        ref={raiseActionRef}
        enableSwipe={false}
        onBackdropPress={onCloseModal}
        animationOffset={50}
        showHeader={false}
        containerStyle={styles.Modal}
        animationDuration={50}
        inOutAnimation={'fade'}
        backdropColor={colors.transparent}
      >
        <View style={styles.SliderButtonContainer}>
          <Button
            TouchableComponent={TouchableOpacity}
            activeOpacity={1}
            title="+"
            containerStyle={{ borderRadius: 0 }}
            buttonStyle={styles.SliderButton}
            titleStyle={styles.SliderButtonText}
            onPress={() => {
              playSliderSound()
              onSliderIncrease()
            }}
          />
          <View style={styles.DividerContainer} />
          <Button
            TouchableComponent={TouchableOpacity}
            activeOpacity={1}
            title="-"
            containerStyle={{ borderRadius: 0 }}
            buttonStyle={styles.SliderButton}
            titleStyle={styles.SliderButtonText}
            onPress={() => {
              playSliderSound()
              onSliderDecrease()
            }}
          />
        </View>
        <TouchableWithoutFeedback onPress={onCloseModal}>
          <View style={styles.Container}>
            <View style={styles.ButtonContainer}>
              <View style={styles.RaiseMultipleContainer}>
                {raisePresetLabels.map((label, index) => {
                  return (
                    <Button
                      key={label + index}
                      title={label}
                      containerStyle={styles.ButtonCommon}
                      buttonStyle={styles.ButtonRaiseCommon}
                      titleStyle={styles.TableButtonTitle}
                      onPress={() => { onRaisePresetPress(index) }}
                    />
                  )
                })}
              </View>
              <View style={styles.RaiseContainer}>
                <View style={styles.SliderTextContainer}>
                  <Input
                    ref={raiseLabelRef}
                    keyboardType={'number-pad'}
                    returnKeyType={'done'}
                    inputContainerStyle={styles.InputUnderline}
                    containerStyle={styles.InputContainer}
                    value={`${raiseValue >= maxRaiseValue ? 'All In' : raiseValue}`}
                    inputStyle={styles.InputText}
                    onChangeText={onChangeText}
                    underlineColorAndroid={null}
                  />
                </View>
                <TouchableWithoutFeedback style={styles.SliderContainer}>
                  <View style={styles.SliderContainer}>
                    <RangeSlider
                      activeColor={colors.palette.blue}
                      inActiveColor={colors.palette.grey36}
                      horizontal={false}
                      sliderMin={0}
                      sliderMax={1000}
                      step={step}
                      handleSize={25}
                      barWidth={6}
                      snapping={true}
                      value={getRaiseSliderValue()}
                      containerStyle={styles.Slider}
                      onValueChange={onSliderValueChange}
                      debounceDelay={0}
                    />
                  </View>
                </TouchableWithoutFeedback>
                <Button
                  title="Raise"
                  containerStyle={styles.ButtonRaiseContainer}
                  buttonStyle={styles.ButtonRaise}
                  titleStyle={styles.TableButtonTitle}
                  onPress={onRaiseRequest}
                />
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SwipeModal>
    )
  })
)
