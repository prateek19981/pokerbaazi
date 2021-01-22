import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { TouchableWithoutFeedback, TouchableOpacity, View, TextInput } from 'react-native'
import { colors } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { styles } from './poker-modal-player-raise-action.styles'
import { PokerModalPlayerRaiseActionProps } from './poker-modal-player-raise-action.props'
import { Button, Input } from 'react-native-elements'
import { AudioPlayer } from '@utils'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { useStores } from '@models'

const fixedMaxRaiseValue = 1000

export const PokerModalPlayerRaiseAction: React.FunctionComponent<PokerModalPlayerRaiseActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, tableIndex, onCloseModal } = props

    const store = useStores()

    const gameState = useGameState(tableIndex)
    const [raiseValue, setRaiseValue] = useState(0)

    const values = useRef({
      min: 0,
      max: 1,
      // raise: 0
    }).current

    const factor = (values.max - values.min) / 1000
    const step = Math.ceil((0.2 * (gameState.state?.gameBigBlind || 1)) / factor)

    // const { flopState, gameBigBlind, currentBetAmount, gameTotalPotAmount } = gameState.state || { }

    const raiseActionRef = useRef(null)
    const raiseSliderRef = useRef(null)
    const raiseInputRef = useRef(null)

    const setData = useRef(({ min, max }: {min: number, max: number}) => {
      values.min = Math.ceil(min)
      values.max = Math.ceil(max)
      setRaiseValue(Math.ceil(min))
      // values.raise = Math.ceil(minValue)
      // setRaiseLabelRange(minValue, maxValue)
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

    const getRaisePresetLabels = () => {
      if (gameState.state?.flopState === 'preFlop') {
        return store.PokerTables.pokerTableSettings.preFlopLabels.map(ele => ele + 'BB')
      } else {
        return store.PokerTables.pokerTableSettings.postFlopLabels.map(ele => ele + '%')
      }
    }

    const raiseStep = gameState.state?.gameBigBlind || 1
    const raisePresetLabels = getRaisePresetLabels()

    const validateRaiseValue = (value: number) => {
      if (value < values.min) {
        value = values.min
      } else if (value > values.max) {
        value = values.max
      } else {
        value = Math.ceil(value)
      }

      return value
    }

    const onRaiseRequest = async () => {
      const value = raiseValue - gameState.state?.currentBetAmount
      const raiseAmount = validateRaiseValue(raiseValue - gameState.state?.currentBetAmount)
      await table.c.gameRaiseAction(raiseAmount)
      start(false)
    }

    const setRaiseLabel = (value: number) => {
      // values.raise = value
      setRaiseValue(value)
      // raiseSliderRef.current.setValue(value)
      raiseInputRef.current.setNativeProps({ text: `${value}` })
    }

    const onChangeText = (value) => {
      let modifiedValues

      value = value.replace(/[^0-9]/g, '')
      value = value ? parseInt(value) : ''

      if (value && (value > values.max || value === 'All In')) {
        modifiedValues = values.max
      } else {
        modifiedValues = value
      }

      setRaiseLabel(modifiedValues)

    }

    const playSliderSound = () => {
      AudioPlayer.playSound('raiseBar').catch()
    }

    const getRaiseSliderValue = () => {
      const factor = fixedMaxRaiseValue / (values.max - values.min)
      return Math.ceil(factor * (raiseValue - values.min))
    }

    const getRaiseValueFromSliderValue = (value: number) => {
      const factor = (values.max - values.min) / fixedMaxRaiseValue
      return Math.ceil(factor * value + values.min)
    }

    const onSliderValueChange = (value: number) => {
      playSliderSound()
      setRaiseLabel(getRaiseValueFromSliderValue(value))
    }

    const onSliderIncrease = () => {
      playSliderSound()
      setRaiseLabel(validateRaiseValue(raiseValue + gameState.state?.gameBigBlind))
    }

    const onSliderDecrease = () => {
      playSliderSound()
      setRaiseLabel(validateRaiseValue(raiseValue - gameState.state?.gameBigBlind))
    }

    const onRaisePresetPress = (index: number) => {
      let value
      const { preFlopLabels, postFlopLabels } = store.PokerTables.pokerTableSettings
      if (gameState.state?.flopState === 'preFlop') {
        value = validateRaiseValue(preFlopLabels[index] * gameState.state?.gameBigBlind)
      } else {
        value = validateRaiseValue((postFlopLabels[index] / 100) * gameState.state?.gameTotalPotAmount)
      }
      setRaiseLabel(value)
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
            onPress={onSliderIncrease}
          />
          <View style={styles.DividerContainer} />
          <Button
            TouchableComponent={TouchableOpacity}
            activeOpacity={1}
            title="-"
            containerStyle={{ borderRadius: 0 }}
            buttonStyle={styles.SliderButton}
            titleStyle={styles.SliderButtonText}
            onPress={onSliderDecrease}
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
                    ref={raiseInputRef}
                    keyboardType={'number-pad'}
                    returnKeyType={'done'}
                    inputContainerStyle={styles.InputUnderline}
                    containerStyle={styles.InputContainer}
                    value={`${raiseValue >= values.max
                      ? 'All In'
                      : raiseValue}`}
                    inputStyle={styles.InputText}
                    onChangeText={onChangeText}
                    underlineColorAndroid={null}
                  />
                </View>
                <TouchableWithoutFeedback style={styles.SliderContainer}>
                  <View style={styles.SliderContainer}>
                    <RangeSlider
                      ref={raiseSliderRef}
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
