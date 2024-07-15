import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Keyboard, TouchableWithoutFeedback, View } from 'react-native'
import { AnimateProps, useAnimatedProps, useSharedValue } from 'react-native-reanimated'

import { CustomPressable, CustomReanimatedTextInput, CustomText, CustomTouchableOpacity, RangeSlider } from '@components'
import { AudioPlayer, Device } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { Logger } from '@services'

import { PresetButton, SliderButton } from './components'

import { PokerModalPlayerRaiseActionProps } from './poker-modal-player-raise-action.props'
import { styles } from './poker-modal-player-raise-action.styles'
import { PokerGameUtils } from '../../poker-table-main/utils'

const ALL_IN_LABEL = `All-in`
const POT_LABEL = `Pot`
const MAX_LABEL = `Max`

export interface ActionData {
  allIn: boolean
  callAmount: number
  gameBigBlind: number
  check: boolean
  fold: boolean
  roundMaxBet: number
  totalPotAmount: number
  currentBetAmount: number
  raiseMax: number
  raiseMin: number
  isPotOpen: boolean
  userBalance: number
  stepData: {
    value: number
    count: number
  }
}

const initialActionData: ActionData = {
  callAmount: null,
  fold: false,
  check: false,
  allIn: null,
  roundMaxBet: 0,
  totalPotAmount: 0,
  currentBetAmount: 0,
  raiseMax: 0,
  raiseMin: 0,
  isPotOpen: false,
  gameBigBlind: 0,
  userBalance: 0,
  stepData: { value: 1, count: 100 }
}

const PresetLabels = ({ table, actionData, onPresetButtonPress }) => {
  const store = useStores()

  const { preFlop, betOptions } = store.PokerTables.pokerTableSettings.currentSettings

  const raisePresetLabels = useMemo(() => {
    Logger.info('raisePresetLabels', actionData)
    const { isPotOpen, raiseMax, roundMaxBet, totalPotAmount, userBalance } = actionData
    let presetLabels: any[]
    if (isPotOpen) {
      presetLabels = preFlop.map((raiseOption: { value: any }, index: number) => {

        const isLastPresetPLO = preFlop.length === index + 1 && table.isPLO

        const value = isLastPresetPLO ? raiseMax : Number(raiseOption.value) * roundMaxBet

        return {
          value,
          label: isLastPresetPLO ? (value >= userBalance ? ALL_IN_LABEL : POT_LABEL) : `${raiseOption.value}X`,
          disabled: isLastPresetPLO ? false : value > raiseMax
        }
      })
    } else {
      presetLabels = betOptions.map(
        (betOption: { label: any; value: { numerator: any; denominator: any } }, index: number) => {

          const { numerator, denominator } = betOption.value
          const isLastPresetPLO = betOptions.length === index + 1 && table.isPLO

          const value = isLastPresetPLO ? raiseMax : (numerator * totalPotAmount) / denominator
          return {
            value,
            label: isLastPresetPLO ? (value >= userBalance ? ALL_IN_LABEL : POT_LABEL) : betOption.label,
            disabled: isLastPresetPLO ? false : value > raiseMax
          }
        },
      )
    }
    Logger.info('presetLabels', presetLabels)
    return presetLabels
  }, [actionData, preFlop, betOptions])

  return (
    <>
      {
        raisePresetLabels.map(({ label, value, disabled }, index: number) => (
          <PresetButton
            key={label + index}
            title={label}
            disabled={disabled}
            onPress={() => onPresetButtonPress(value)}
          />
        ))
      }
    </>
  )
}

export const PokerModalPlayerRaiseAction = memo(forwardRef((props:PokerModalPlayerRaiseActionProps, ref) => {

  const { table, onCloseModal } = props

  const store = useStores()

  const actionData = useRef<ActionData>(initialActionData)
  const raiseActionRef = useRef(null)
  const textInputRef = useRef(null)
  const isRaiseVisible = useRef(false)
  const raiseValueRef = useRef(0)
  const raiseValueAnimated = useSharedValue('0', true)

  const [sliderValue, setSliderValue] = useState(0)
  const [isEditing, setEditing] = useState(false)
  const [stepData, setStepData] = useState({ value: 1, count: 0 })
  const [isStackBB, setStackBB] = useState(table.isStackBB)

  const { gameBigBlind = 1, raiseMin, raiseMax, userBalance } = actionData.current
  const isValueMax = raiseValueRef.current >= raiseMax && raiseValueRef.current >= Math.floor(userBalance)
  const raiseSuffix = isStackBB ? (isValueMax && !isEditing) ? '' : 'BB' : ''
  const isValueChangeAllowed = !!stepData.count

  const textInputAnimatedProps = useAnimatedProps(() => {
    return {
      text: raiseValueAnimated.value,
    } as AnimateProps<any>
  })

  Logger.log('PokerModalPlayerRaiseAction ==============>', { isEditing, raiseMin, raiseMax, stepData, gameBigBlind, sliderValue, userBalance })

  const validateRaiseValue = (value: number) => {
    Logger.log('validateRaiseValue', value, actionData.current)
    const { raiseMin, raiseMax } = actionData.current
    if (value < raiseMin) value = raiseMin
    else if (value > raiseMax) value = raiseMax

    return table.isTourney ? Math.floor(value) : value
  }

  const updateRaiseValue = (value: number, isEditing = false) => {
    const { raiseMin, raiseMax, userBalance, gameBigBlind, stepData } = actionData.current
    value = isEditing ? value : validateRaiseValue(value)

    if (value !== raiseValueRef.current && isRaiseVisible.current) play()

    raiseValueRef.current = Number(value.toFixed(2))

    const isValueMax = raiseValueRef.current >= raiseMax && raiseValueRef.current >= Math.floor(userBalance)

    raiseValueAnimated.value = isEditing
      ? `${table.isStackBB ? raiseValueRef.current / gameBigBlind : raiseValueRef.current}`
      : `${
        isValueMax
          ? table.isPLO ? MAX_LABEL : ALL_IN_LABEL
          : PokerGameUtils.getFormattedGameBalance(raiseValueRef.current, gameBigBlind, table.isStackBB).replace('BB', '')
      }`
    setSliderValue(Math.ceil((raiseValueRef.current - raiseMin) / stepData.value))
  }

  const isRaiseActionVisible = () => {
    return isRaiseVisible.current
  }

  const play = useCallback(async () => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
        AudioPlayer.playSound('raiseBar', true)
      }
    } catch (err) {
      console.error('Cannot play sound: raiseBar', err)
    }
  }, [store.isAppMinimized])

  const onRaiseRequest = async () => {
    // when we instantly press 'Raise' button after changing slider value,
    // setState being asynchronous sometimes is not able to set the updated value and raises the previously set minimum value,
    // so using useRef which is synchronous
    const betAmount = raiseValueRef.current - (table.newGameEngine ? 0 : actionData.current.currentBetAmount)
    Logger.log('onRaiseRequest', { betAmount })
    await table.c.gameRaiseAction(betAmount)
    hide()
  }

  const onTextInputContainerPress = () => {
    textInputRef.current?.focus()
  }

  const onChangeText = (text: string) => {
    if (!text || /^[0-9]+(\.[0-9]{0,2})?$/.test(text)) {
      const value = text ? parseFloat(text) : 0
      updateRaiseValue(isStackBB ? value * gameBigBlind : value, true)
    }
  }

  const onSliderValueChange = (value: number) => {
    textInputRef.current?.blur()
    updateRaiseValue(raiseMin + value * stepData.value)
  }

  const onSliderIncrease = () => {
    textInputRef.current?.blur()
    isValueChangeAllowed && updateRaiseValue(raiseValueRef.current + (0.5 * gameBigBlind))
  }

  const onSliderDecrease = () => {
    textInputRef.current?.blur()
    isValueChangeAllowed && updateRaiseValue(raiseValueRef.current - (0.5 * gameBigBlind))
  }

  const onTextInputFocus = () => {
    updateRaiseValue(raiseValueRef.current, true)
    setEditing(true)
  }

  const onTextInputBlur = () => {
    updateRaiseValue(raiseValueRef.current, false)
    setEditing(false)
  }

  const setData = (data: ActionData) => {
    Logger.log('setData', JSON.stringify(data))
    const gameBigBlind = data.gameBigBlind
    const raiseDifference = data.raiseMax - data.raiseMin
    const stepValue = 0.2 * (gameBigBlind || 1)
    const stepCount = Math.ceil(raiseDifference / stepValue)
    actionData.current = data
    actionData.current.stepData = { value: stepValue, count: stepCount }
    updateRaiseValue(actionData.current.raiseMin)
    setStepData(actionData.current.stepData)
  }

  const updateStack = () => {}

  const show = () => {
    isRaiseVisible.current = true
    setStackBB(table.isStackBB)
    updateRaiseValue(raiseValueRef.current)
    textInputRef.current?.blur()
    raiseActionRef.current?.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute', opacity: 1 } })
  }

  const hide = () => {
    isRaiseVisible.current = false
    textInputRef.current?.blur()
    raiseActionRef.current?.setNativeProps({ display: 'none', pointerEvents: 'none', style: { position: 'relative', opacity: 0 } })
  }

  useEffect(() => {

    const keyboardHideListener = Keyboard.addListener(Device.isIOS ? 'keyboardWillHide' : 'keyboardDidHide', textInputRef.current?.blur)

    return () => keyboardHideListener?.remove()

  }, [])

  useImperativeHandle(ref, () => ({ show, hide, setData, isRaiseActionVisible, updateStack }))

  return (
    <View ref={raiseActionRef} style={styles.Container}>
      <CustomPressable animated={false} onPress={onCloseModal} style={styles.Backdrop}>
        <View style={styles.SubContainer}>
          <View style={styles.ButtonContainer}>
            <View style={styles.RaiseMultipleContainer}>
              <PresetLabels table={table} actionData={actionData.current} onPresetButtonPress={updateRaiseValue} />
            </View>
              <View style={styles.RaiseContainer}>
                <TouchableWithoutFeedback onPress={isValueChangeAllowed ? onTextInputContainerPress : null}>
                  <View style={styles.SliderTextContainer}>
                    <CustomReanimatedTextInput
                      ref={textInputRef}
                      testID="game-table-raise-bar-input"
                      keyboardType={'number-pad'}
                      returnKeyType={'done'}
                      style={styles.InputContainer}
                      onChangeText={onChangeText}
                      underlineColorAndroid={null}
                      editable={isValueChangeAllowed}
                      onFocus={onTextInputFocus}
                      onBlur={onTextInputBlur}
                      animatedProps={textInputAnimatedProps}
                    />
                     {raiseSuffix ? <CustomText style={styles.InputText}>{raiseSuffix}</CustomText> : null}
                  </View>
                </TouchableWithoutFeedback>
                <TouchableWithoutFeedback>
                  <View style={styles.SliderContainer} pointerEvents={'box-none'}>
                    <RangeSlider
                      activeColor={colors.palette.blue}
                      inActiveColor={colors.palette.grey36}
                      horizontal={false}
                      sliderMin={0}
                      sliderMax={isValueChangeAllowed ? stepData.count : 1}
                      handleSize={25}
                      barWidth={6}
                      snapping={true}
                      value={isValueChangeAllowed ? sliderValue : 1}
                      containerStyle={styles.Slider}
                      onValueChange={onSliderValueChange}
                      debounceDelay={0}
                      disabled={!isValueChangeAllowed}
                    />
                  </View>
                </TouchableWithoutFeedback>
              </View>
            <CustomTouchableOpacity onPress={onRaiseRequest} style={styles.ButtonRaise}>
              <CustomText style={styles.RaiseButtonTitle}>Raise</CustomText>
            </CustomTouchableOpacity>
          </View>
          <View style={styles.SliderButtonContainer}>
            <SliderButton title={'+'} onPress={onSliderIncrease} customStyle={styles.AddButtonContainer} />
            <View style={styles.DividerContainer} />
            <SliderButton title={'-'} onPress={onSliderDecrease} customStyle={styles.SubtractButtonContainer} />
          </View>
        </View>
      </CustomPressable>
    </View>
  )
}))
