import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { TouchableWithoutFeedback, TouchableOpacity, View, TextInput } from 'react-native'
import { colors } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { styles } from './poker-modal-player-raise-action.styles'
import { PokerModalPlayerRaiseActionProps } from './poker-modal-player-raise-action.props'
import { Button, Input } from 'react-native-elements'
import { AudioPlayer } from '@utils'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { useStores } from '@models'
import { enableAudio } from '../poker-table-view/poker-table-view.config'

// const fixedMaxRaiseValue = 1000

export const PokerModalPlayerRaiseAction: React.FunctionComponent<PokerModalPlayerRaiseActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, tableIndex, onCloseModal } = props
    const store = useStores()
    const getStatusText = () => {
      switch (table.gameType) {
        case 1:
          return 'All in'
        case 2:
          return 'Max'
        default:
          return 'All in'
      }
    }
    const gameState = useGameState(tableIndex)
    const [raiseValue, setRaiseValue] = useState(0)
    const [callAmount, setCallAmount] = useState(0)
    const values = useRef({
      min: 0,
      max: 1,
    }).current
    let prevSliderValue = useRef(0).current

    // const factor = (values.max - values.min) / 1000
    const step = useRef(Math.ceil((0.2 * (gameState.state?.gameBigBlind || 1))))
    const play = useCallback(async (sound: string) => {
      try {
        if (table.isAudible && !store.isAppMinimized && enableAudio) {
          await AudioPlayer.playSound(sound)
        }
      } catch (err) {
        console.error('Cannot play sound: ', sound, err)
      }
    }, [table, store.isAppMinimized])

    const raiseActionRef = useRef(null)
    const raiseSliderRef = useRef(null)
    const raiseInputRef = useRef(null)

    const setData = useRef((data) => {
      const { raise, callAmount } = data
      if (raise) {
        const { min, max } = raise
        values.min = Math.ceil(min)
        values.max = Math.ceil(max)
        prevSliderValue = 0
        // const factor = (values.max - values.min) / 1000
        step.current = Math.ceil((0.2 * (gameState.state?.gameBigBlind || 1)))
        setRaiseValue(Math.ceil(min))
      }
      setCallAmount(callAmount)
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

    const isPotOpen = (callAmount) => {
      if (callAmount) {
        return true
      } else {
        if (gameState.state?.flopState === 'preFlop') {
          return true
        } else {
          return false
        }
      }
    }
    const getRaisePresetLabels = () => {
      if (isPotOpen(callAmount)) {
        return store.PokerTables.pokerTableSettings.preFlopLabels.map(ele => ele + 'X')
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
      setRaiseValue(value)
      // raiseInputRef.current.setNativeProps({ text: `${value}` })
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

    // const getRaiseSliderValue = () => {
    //   // if (values.max === values.min) {
    //   //   return fixedMaxRaiseValue
    //   // }
    //   // const factor = fixedMaxRaiseValue / (values.max - values.min)
    //   // return Math.ceil(factor * (raiseValue - values.min))
    //   // return raiseValue
    // }

    // const getRaiseValueFromSliderValue = (value: number) => {
    //   const factor = (values.max - values.min) / fixedMaxRaiseValue
    //   return Math.ceil(factor * value + values.min)
    // }

    const isStepValue = (value) => {
      const n = ((value - values.min) / step.current) + 1
      return Number.isInteger(n)
    }

    const onSliderValueChange = (value: number) => {
      if (step.current && value !== prevSliderValue && isStepValue(value)) {
        play('raiseBar').then(() => {})
        prevSliderValue = value
      }
      setRaiseLabel(value)
    }

    const onSliderIncrease = () => {
      setRaiseLabel(validateRaiseValue(raiseValue + (0.2 * gameState.state?.gameBigBlind)))
      play('raiseBar').then(() => {})
    }

    const onSliderDecrease = () => {
      setRaiseLabel(validateRaiseValue(raiseValue - (0.2 * gameState.state?.gameBigBlind)))
      play('raiseBar').then(() => {})
    }

    const onRaisePresetPress = (index: number) => {
      let value
      const { preFlopLabels, postFlopLabels } = store.PokerTables.pokerTableSettings
      if (isPotOpen(callAmount)) {
        value = validateRaiseValue(preFlopLabels[index] * ((callAmount || 0) + (gameState.state?.currentBetAmount || (gameState.state?.gameBigBlind || 0))))
      } else {
        value = validateRaiseValue((postFlopLabels[index] / 100) * gameState.state?.gameTotalPotAmount)
      }
      setRaiseLabel(value)
    }

    const user = gameState.state?.userSeats.filter(user => gameState.state.userSeatId === user.seatId)
    const userBalance = user[0]?.stake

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
                    value={`${raiseValue >= values.max && values.max >= Math.floor(userBalance)
                      ? getStatusText()
                      : store.PokerTables.getFormattedBalance(raiseValue, gameState.state?.gameBigBlind)}`}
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
                      sliderMin={values.min}
                      sliderMax={values.max}
                      step={step.current}
                      handleSize={25}
                      barWidth={6}
                      snapping={true}
                      value={raiseValue}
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
