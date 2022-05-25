import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { TouchableOpacity, View, Animated, TouchableWithoutFeedback } from 'react-native'

import { RangeSlider, Button, Input, CustomTouchableOpacity } from '@components'
import { AudioPlayer, SoundType } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { Logger } from '@services'

import { useGameState } from '../../poker-table-main/poker-table-main-state'

import { PokerModalPlayerRaiseActionProps } from './poker-modal-player-raise-action.props'
import { styles } from './poker-modal-player-raise-action.styles'

export const PokerModalPlayerRaiseAction: React.FunctionComponent<PokerModalPlayerRaiseActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, onCloseModal } = props
    const store = useStores()

    const isPLO = () => {
      return (table?.gameId === 2 || table?.gameId === 17 || table?.gameId === 20)
    }

    const getStatusText = () => {
      return isPLO() ? 'Max' : 'All in'
    }

    const gameState = useGameState(table?.roomId)
    const user = gameState.state?.userSeats.filter(user => gameState.state.userSeatId === user.seatId)
    const userBalance = user[0]?.stake
    const isRaiseVisible = useRef(false)

    const [raiseValue, setRaiseValue] = useState(0)
    const [callAmount, setCallAmount] = useState(0)

    const step = useRef(Math.ceil((0.2 * (gameState.state?.gameBigBlind || 1))))
    const values = useRef({ min: 0, max: 1, }).current
    let prevSliderValue = useRef(0).current

    const raiseActionRef = useRef(null)
    const raiseSliderRef = useRef(null)
    const raiseInputRef = useRef(null)
    const opacity = useRef(new Animated.Value(0)).current

    const setData = useRef((data) => {
      const { raise, callAmount } = data
      if (raise) {
        const { min, max } = raise
        values.min = Math.ceil(min)
        values.max = Math.ceil(max)
        prevSliderValue = 0
        step.current = Math.ceil((0.2 * (gameState.state?.gameBigBlind || 1)))
        setRaiseValue(Math.ceil(min))
      }
      setCallAmount(callAmount)
    }).current

    const hide = useRef(() => {
      opacity.setValue(0)
      isRaiseVisible.current = false
      raiseActionRef.current && raiseActionRef.current.setNativeProps({ display: 'none', pointerEvents: 'none', style: { position: 'relative' } })
    }).current

    const show = useRef(() => {
      isRaiseVisible.current = true
      raiseActionRef.current && raiseActionRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute' } })
      opacity.setValue(1)
    }).current

    const isRaiseActionVisible = () => {
      return isRaiseVisible.current
    }

    useImperativeHandle(ref, () => ({ show, hide, setData, isRaiseActionVisible }))

    const play = useCallback(async (sound: SoundType) => {
      try {
        if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
          await AudioPlayer.playSound(sound, true)
        }
      } catch (err) {
        Logger.error('Cannot play sound: ', sound, err)
      }
    }, [table, store.isAppMinimized])

    const isPotOpen = (callAmount) => {
      if (callAmount) {
        return true
      } else {
        return gameState.state?.flopState === 'preFlop'
      }
    }

    const validateRaiseValue = (value: number) => {
      const checkVal = (val) => table.newGameEngine ? val : val - gameState.state?.currentBetAmount

      if (value < (checkVal(values.min))) {
        value = values.min
      } else if (value > (checkVal(values.max))) {
        value = values.max
      }

      return value
    }

    const onRaiseRequest = async () => {
      const raiseAmount = table.newGameEngine ? validateRaiseValue(raiseValue) : validateRaiseValue(raiseValue - gameState.state?.currentBetAmount)
      await table.c.gameRaiseAction(raiseAmount)
      hide()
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

      setRaiseValue(modifiedValues)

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
      setRaiseValue(newValue)
    }

    const onSliderIncrease = () => {
      setRaiseValue(validateRaiseValue(raiseValue + Math.ceil(0.5 * gameState.state?.gameBigBlind)))
      play('raiseBar').then(() => {})
    }

    const onSliderDecrease = () => {
      setRaiseValue(validateRaiseValue(raiseValue - Math.ceil(0.5 * gameState.state?.gameBigBlind)))
      play('raiseBar').then(() => {})
    }

    const getRaisePresetLabels = () => {
      let presetLabels
      Logger.error('getRaisePresetLabels callAmount - ', callAmount)
      Logger.error('getRaisePresetLabels isPotOpen - ', isPotOpen(callAmount))
      Logger.error('getRaisePresetLabels currentBetAmount - ', gameState.state?.currentBetAmount)
      Logger.error('getRaisePresetLabels flopState - ', gameState.state?.flopState)
      if (isPotOpen(callAmount)) {
        presetLabels = store.PokerTables.pokerTableSettings.currentSettings.preFlop
          .map((raiseOption, index) => {
            const raiseOptionValue = Number(raiseOption.value)
            const raiseOptionLabel = `${raiseOption.value}X`
            const isLastPreset = store.PokerTables.pokerTableSettings.currentSettings.preFlop.length === (index + 1)
            const value = isLastPreset && isPLO()
              ? values.max
              : raiseOptionValue * ((callAmount || 0) + (gameState.state?.currentBetAmount || 0))
            const disabled = value > values.max || value > userBalance
            const label = isLastPreset && isPLO() ? `Pot` : raiseOptionLabel
            return ({
              label: isLastPreset && isPLO() && values.max === userBalance + gameState.state?.currentBetAmount ? 'All-in' : label,
              value: isLastPreset && isPLO() && values.max === userBalance + gameState.state?.currentBetAmount ? values.max : value,
              disabled: isLastPreset && isPLO() && values.max === userBalance + gameState.state?.currentBetAmount ? false : disabled,
            })
          })
      } else {
        presetLabels = store.PokerTables.pokerTableSettings.currentSettings.betOptions
          .map((betOption, index) => {
            const betOptionValue = Number(betOption.value) / 100
            const betOptionLabel = betOption.label
            const isLastPreset = store.PokerTables.pokerTableSettings.currentSettings.betOptions.length === (index + 1)
            const value = isLastPreset && isPLO() ? gameState.state?.gameTotalPotAmount : betOptionValue * gameState.state?.gameTotalPotAmount
            const disabled = value > values.max || value > userBalance
            const label = isLastPreset && isPLO() ? `Pot` : betOptionLabel
            return ({
              label: isLastPreset && isPLO() && values.max === userBalance ? 'All-in' : label,
              value: isLastPreset && isPLO() && values.max === userBalance ? userBalance : value,
              disabled: isLastPreset && isPLO() && values.max === userBalance ? false : disabled,
            })
          })
      }
      Logger.error('PRESET_LABELS', presetLabels)
      return presetLabels
    }

    return (
      <Animated.View ref={raiseActionRef} style={[styles.Container, { opacity }]}>
        <CustomTouchableOpacity onPress={onCloseModal} activeOpacity={1}>
          <View style={styles.SubContainer}>
            <View style={styles.ButtonContainer}>
              <View style={styles.RaiseMultipleContainer}>
                { getRaisePresetLabels().map(({ label, value, disabled }, index) => {
                  return (
                    <Button
                      key={label + index}
                      title={label}
                      containerStyle={styles.ButtonCommon}
                      buttonStyle={styles.ButtonRaiseCommon}
                      titleStyle={styles.TableButtonTitle}
                      onPress={() => {
                        setRaiseValue(value)
                        play('raiseBar').then(() => {})
                      }}
                      disabled={disabled}
                      disabledStyle={styles.ButtonRaiseCommonDisabled}
                    />
                  )
                })
                }
              </View>
              <TouchableWithoutFeedback>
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
                        : store.PokerTables.getFormattedBalance(raiseValue, gameState.state?.gameBigBlind, gameState.state?.isTourney)}`}
                      inputStyle={styles.InputText}
                      onChangeText={onChangeText}
                      underlineColorAndroid={null}
                    />
                  </View>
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
            <View style={styles.SliderButtonContainer}>
              <Button
                activeOpacity={1}
                TouchableComponent={TouchableOpacity}
                title="+"
                containerStyle={styles.AddButtonContainer}
                buttonStyle={styles.SliderButton}
                titleStyle={styles.SliderButtonText}
                onPress={onSliderIncrease}
              />
              <View style={styles.DividerContainer} />
              <Button
                activeOpacity={1}
                TouchableComponent={TouchableOpacity}
                title="-"
                containerStyle={styles.SubtractButtonContainer}
                buttonStyle={styles.SliderButton}
                titleStyle={styles.SliderButtonText}
                onPress={onSliderDecrease}
              />
            </View>
          </View>
        </CustomTouchableOpacity>
      </Animated.View>
    )
  })
)
