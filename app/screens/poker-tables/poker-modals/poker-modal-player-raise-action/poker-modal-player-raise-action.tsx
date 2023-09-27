import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { TouchableWithoutFeedback, View } from 'react-native'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { AnimationType, CustomLottieView, CustomPressable, CustomText, CustomTextInput, RangeSlider } from '@components'
import { AudioPlayer, SoundType, animateTiming } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { Logger } from '@services'
import { GAME_ID } from '@constants'

import { PresetButton, SliderButton } from './components'
import pointerLottie from './assets/finger-gesture.json'
import pulseLottie from './assets/pulse.json'

import { PokerModalPlayerRaiseActionProps } from './poker-modal-player-raise-action.props'
import { styles } from './poker-modal-player-raise-action.styles'
import { TUTORIAL_Z_INDEX } from '../../poker-table-view-tutorial/poker-table-view-tutorial.config'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const ALL_IN_LABEL = `All-in`
const POT_LABEL = `Pot`

const MovingPointer = forwardRef((props: any, ref) => {
  const movingPointer = useSharedValue(-1, true)
  const containerRef = useRef(null)

  const movingPointerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: interpolate(movingPointer.value, [-1, 0, 1], [0, -200, 0]) }],
    }
  })

  const hide = () => {
    containerRef.current?.setNativeProps({ display: 'none' })
  }
  const show = async () => {
    containerRef.current?.setNativeProps({ display: 'flex' })
    await animateTiming(movingPointer, 1, { duration: 3200 })
    containerRef.current?.setNativeProps({ display: 'none' })
  }
  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <Animated.View ref={containerRef} style={[styles.LottieContainer, movingPointerStyle]}>
      <CustomLottieView style={styles.pulseLottie} source={pulseLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
      <CustomLottieView style={styles.pointerLottie} source={pointerLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
    </Animated.View>
  )
})
export const PokerModalPlayerRaiseAction: React.FunctionComponent<PokerModalPlayerRaiseActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, onCloseModal } = props
    const store = useStores()

    const isPLO = [GAME_ID.PLO_4, GAME_ID.PLO_5, GAME_ID.PLO_6].includes(table?.gameId)

    const gameState = table?.c?.gameState
    const user = gameState?.userSeats.filter((user) => gameState?.userSeatId === user.seatId)
    const userBalance = user[0]?.stake
    const isRaiseVisible = useRef(false)
    const movingPointerRef = useRef(null)

    const [raiseValue, setRaiseValue] = useState(0)
    const [callAmount, setCallAmount] = useState(0)
    const [reload, forceReload] = useState(false)

    const raiseRefValue = useRef(0)
    const step = useRef(0.2 * (gameState?.gameBigBlind || 1))
    const values = useRef({
      min: 0,
      max: 1,
      roundMaxBet: (callAmount || 0) + (gameState?.currentBetAmount || 0),
      totalPotAmount: gameState?.gameTotalPotAmount || 0,
    }).current
    let prevSliderValue = useRef(0).current

    const raiseActionRef = useRef(null)
    const raiseSliderRef = useRef(null)
    const raiseInputRef = useRef(null)

    const isStackBB = (store.PokerTables.isBBTourneySelected && gameState.isTourney) || (store.PokerTables.isBBCashGameSelected && !gameState.isTourney)

    const updateRaiseValue = (value) => {
      setRaiseValue(table?.isTourney ? parseInt(value) : value)
      // raiseSliderRef.current && raiseSliderRef.current?.setValue(table?.isTourney ? parseInt(value) : value)
      raiseRefValue.current = table?.isTourney ? parseInt(value) : value
    }

    const updateStack = () => forceReload(!reload)

    const setData = useRef((data) => {
      Logger.info('raise data', data)
      const { raise, callAmount } = data
      if (raise) {
        const { min, max, roundMaxBet = 0, totalPotAmount = 0 } = raise
        values.min = min
        values.max = max
        if (roundMaxBet) {
          values.roundMaxBet = roundMaxBet
        } else {
          values.roundMaxBet = (callAmount || 0) + (gameState?.currentBetAmount || 0)
        }
        if (totalPotAmount) {
          values.totalPotAmount = totalPotAmount
        } else {
          values.totalPotAmount = gameState?.gameTotalPotAmount
        }
        prevSliderValue = 0
        step.current = 0.2 * (gameState?.gameBigBlind || 1)
        updateRaiseValue(min)
      }
      setCallAmount(callAmount)
    }).current

    const hide = useRef(() => {
      isRaiseVisible.current = false
      raiseActionRef.current &&
        raiseActionRef.current.setNativeProps({ display: 'none', pointerEvents: 'none', style: { position: 'relative', opacity: 0 } })
      if (table?.isTutorial) {
        movingPointerRef.current?.hide()
      }
    }).current

    const show = useRef(() => {
      isRaiseVisible.current = true
      raiseActionRef.current &&
        raiseActionRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute', opacity: 1 } })

      if (table?.isTutorial) {
        movingPointerRef.current?.show()
      }
    }).current

    const isRaiseActionVisible = () => {
      return isRaiseVisible.current
    }

    useImperativeHandle(ref, () => ({ show, hide, setData, isRaiseActionVisible, updateStack }))

    const play = useCallback(
      async (sound: SoundType) => {
        try {
          if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
            await AudioPlayer.playSound(sound, true)
          }
        } catch (err) {
          Logger.error('Cannot play sound: ', sound, err)
        }
      },
      [table, store.isAppMinimized],
    )

    const isPotOpen = (callAmount) => {
      if (callAmount) {
        return true
      } else {
        return gameState?.flopState === 'preFlop'
      }
    }

    const validateRaiseValue = (value: number) => {
      if (value < values.min) {
        value = values.min
      } else if (value > values.max) {
        value = values.max
      }

      return value
    }

    const onRaiseRequest = async () => {
      // when we instantly press 'Raise' button after changing slider value,
      // setState being asynchronous sometimes is not able to set the updated value and raises the previously set minimum value,
      // so using useRef which is synchronous
      const raiseAmount = validateRaiseValue(raiseRefValue.current)
      await table.c.gameRaiseAction(raiseAmount)
      hide()
    }

    const onChangeText = (value) => {
      let modifiedValues

      const isDecimal = /^[+-]?[0-9]+(\.[0-9]+)?$/.test(value)
      if (!isDecimal) value = value.replace(/[^0-9]/g, '')
      value = value ? (isDecimal ? parseFloat(value) : parseInt(value)) : 0

      if (value && isStackBB) {
        value = value * gameState?.gameBigBlind
      }

      if (value && (value > values.max || value === 'All In')) {
        modifiedValues = values.max
      } else {
        modifiedValues = value
      }

      updateRaiseValue(modifiedValues)
    }

    const onSliderValueChange = (value: number) => {
      let newValue: number
      if (value >= values.max) newValue = values.max
      else if (value <= values.min) newValue = values.min
      else newValue = values.min + Math.round((value - values.min) / step.current) * step.current

      if (step.current && newValue !== prevSliderValue) {
        play('raiseBar').then(() => {})
        prevSliderValue = newValue
      }
      updateRaiseValue(newValue)
    }

    const onSliderIncrease = () => {
      updateRaiseValue(validateRaiseValue(raiseValue + 0.5 * gameState?.gameBigBlind))
      play('raiseBar').then(() => {})
    }

    const onSliderDecrease = () => {
      updateRaiseValue(validateRaiseValue(raiseValue - 0.5 * gameState?.gameBigBlind))
      play('raiseBar').then(() => {})
    }

    const getRaisePresetLabels = () => {
      Logger.info('raise values', values)
      let presetLabels
      if (isPotOpen(callAmount)) {
        presetLabels = store.PokerTables.pokerTableSettings.currentSettings.preFlop.map((raiseOption, index) => {
          const raiseOptionValue = Number(raiseOption.value)
          const raiseOptionLabel = `${raiseOption.value}X`
          const isLastPresetPLO = store.PokerTables.pokerTableSettings.currentSettings.preFlop.length === index + 1 && isPLO
          const value = isLastPresetPLO ? values.max : raiseOptionValue * values.roundMaxBet
          const disabled = isLastPresetPLO ? false : value > values.max || value > userBalance
          const label = isLastPresetPLO ? (value >= userBalance ? ALL_IN_LABEL : POT_LABEL) : raiseOptionLabel
          return { label, value, disabled }
        })
      } else {
        presetLabels = store.PokerTables.pokerTableSettings.currentSettings.betOptions.map((betOption, index) => {
          const betOptionLabel = betOption.label
          const { numerator, denominator } = betOption.value
          const isLastPresetPLO = store.PokerTables.pokerTableSettings.currentSettings.betOptions.length === index + 1 && isPLO
          const value = isLastPresetPLO ? values.max : (numerator * values.totalPotAmount) / denominator
          const disabled = isLastPresetPLO ? false : value > values.max || value > userBalance
          const label = isLastPresetPLO ? (value >= userBalance ? ALL_IN_LABEL : POT_LABEL) : betOptionLabel
          return { label, value, disabled }
        })
      }
      Logger.info('presetLabels', presetLabels)
      return presetLabels
    }

    const PresetLabels = () => {
      return getRaisePresetLabels().map(({ label, value, disabled }, index) => (
        <PresetButton
          key={label + index}
          title={label}
          disabled={disabled}
          onPress={() => {
            updateRaiseValue(value)
            play('raiseBar').then(() => {})
          }}
        />
      ))
    }

    const isValueMax = raiseValue >= values.max && values.max >= Math.floor(userBalance)
    return (
      <View
        ref={raiseActionRef}
        style={[
          styles.Container,
          { zIndex: store.PokerTables.activeTable?.isTutorial ? TUTORIAL_Z_INDEX.PLAYER_RAISE_ACTION : Z_INDEX_MODALS.PLAYER_RAISE_ACTION },
        ]}
      >
        <CustomPressable animated={false} onPress={onCloseModal}>
          <View style={styles.SubContainer}>
            <View style={styles.ButtonContainer}>
              <View style={styles.RaiseMultipleContainer}>
                <PresetLabels />
              </View>
              <TouchableWithoutFeedback>
                <View style={styles.RaiseContainer}>
                  <View style={styles.SliderTextContainer}>
                    <CustomTextInput
                      testID="game-table-raise-bar-input"
                      ref={raiseInputRef}
                      keyboardType={'number-pad'}
                      returnKeyType={'done'}
                      style={styles.InputContainer}
                      value={`${
                        isValueMax
                          ? isPLO
                            ? 'Max'
                            : 'All in'
                          : store.PokerTables.getFormattedBalance(raiseValue, gameState?.gameBigBlind, gameState?.isTourney)?.split('BB')[0]
                      }`}
                      onChangeText={onChangeText}
                      underlineColorAndroid={null}
                      editable={true}
                    />
                    {isValueMax || !isStackBB ? <></> : <CustomText style={styles.InputText}>BB</CustomText>}
                  </View>
                  <View style={styles.SliderContainer}>
                    <RangeSlider
                      ref={raiseSliderRef}
                      activeColor={colors.palette.blue}
                      inActiveColor={colors.palette.grey36}
                      horizontal={false}
                      sliderMin={values.min}
                      sliderMax={values.min + Math.ceil((values.max - values.min) / step.current) * step.current}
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
                </View>
              </TouchableWithoutFeedback>
              <CustomPressable useRn={true} animationType={AnimationType.OPACITY} onPress={onRaiseRequest} style={styles.ButtonRaise}>
                <CustomText style={styles.RaiseButtonTitle}>Raise</CustomText>
              </CustomPressable>
            </View>
            {table?.isTutorial ? <MovingPointer ref={movingPointerRef} /> : null}
            <View style={styles.SliderButtonContainer}>
              <SliderButton title={'+'} onPress={onSliderIncrease} customStyle={styles.AddButtonContainer} />
              <View style={styles.DividerContainer} />
              <SliderButton title={'-'} onPress={onSliderDecrease} customStyle={styles.SubtractButtonContainer} />
            </View>
          </View>
        </CustomPressable>
      </View>
    )
  }),
)
