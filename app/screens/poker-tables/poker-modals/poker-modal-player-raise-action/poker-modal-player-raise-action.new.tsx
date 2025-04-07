import { getBetOption } from '@constants'
import React, { forwardRef, JSX, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Keyboard, TextInput, TouchableWithoutFeedback, View } from 'react-native'
import { AnimatedProps, useAnimatedProps, useSharedValue } from 'react-native-reanimated'

import { CustomPressable, CustomReanimatedTextInput, CustomText, CustomTouchableOpacity, RangeSlider } from '@components'
import { AudioPlayer, Device } from '@utils'
import { colors } from '@theme'
import { BETTING_SETTINGS_OPTIONS, useStores } from '@models'
import { config } from '@config'
import { Logger } from '@services'

import { PresetButton, SliderButton } from './components'

import { PokerModalPlayerRaiseActionProps } from './poker-modal-player-raise-action.props'
import { styles } from './poker-modal-player-raise-action.styles'
import { PokerGameUtils } from '../../poker-table-main/utils'

const ALL_IN_LABEL = 'All-in'
const POT_LABEL = 'Pot'
const MAX_LABEL = 'Max'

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

const preFlopMenu = [
  { key: BETTING_SETTINGS_OPTIONS.PRE_FLOP_FIRST },
  { key: BETTING_SETTINGS_OPTIONS.PRE_FLOP_SECOND },
  { key: BETTING_SETTINGS_OPTIONS.PRE_FLOP_THIRD, isLast: true }
]

const betMenu = [
  { key: BETTING_SETTINGS_OPTIONS.BETTING_FIRST, numeratorKey: BETTING_SETTINGS_OPTIONS.BETTING_FIRST_NUMERATOR, denominatorKey: BETTING_SETTINGS_OPTIONS.BETTING_FIRST_DENOMINATOR },
  { key: BETTING_SETTINGS_OPTIONS.BETTING_SECOND, numeratorKey: BETTING_SETTINGS_OPTIONS.BETTING_SECOND_NUMERATOR, denominatorKey: BETTING_SETTINGS_OPTIONS.BETTING_SECOND_DENOMINATOR },
  { key: BETTING_SETTINGS_OPTIONS.BETTING_THIRD, numeratorKey: BETTING_SETTINGS_OPTIONS.BETTING_THIRD_NUMERATOR, denominatorKey: BETTING_SETTINGS_OPTIONS.BETTING_THIRD_DENOMINATOR,  isLast: true }
]

const PresetLabels = ({ table, actionData, onPresetButtonPress }): JSX.Element => {
  const store = useStores()

  const { tableBettingSettings } = store.PokerTables.pokerTableSettings

  const raisePresetLabels = useMemo(() => {
    Logger.info('PresetLabels::raisePresetLabels', actionData)
    const { isPotOpen, raiseMax, roundMaxBet, totalPotAmount, userBalance } = actionData

    const presetLabels =  isPotOpen
      ? preFlopMenu.map((item) => {
        const isLastPresetPLO = item.isLast && table.isPLO
        const value = isLastPresetPLO ? raiseMax : Number(tableBettingSettings[item.key]) * roundMaxBet
        return {
          value,
          label: isLastPresetPLO ? (value >= userBalance ? ALL_IN_LABEL : POT_LABEL) : `${tableBettingSettings[item.key]}X`,
          disabled: isLastPresetPLO ? false : value > raiseMax
        }
      })
      : betMenu.map((item) => {
        const numerator = tableBettingSettings[item.numeratorKey]
        const denominator = tableBettingSettings[item.denominatorKey]
        const isLastPresetPLO = item.isLast && table.isPLO
        const value = isLastPresetPLO ? raiseMax : (numerator * totalPotAmount) / denominator

        const label = getBetOption(numerator, denominator)?.label || ''

        return {
          value,
          label: isLastPresetPLO ? (value >= userBalance ? ALL_IN_LABEL : POT_LABEL) : label,
          disabled: isLastPresetPLO ? false : value > raiseMax
        }
      })
    Logger.info('PresetLabels::raisePresetLabels', presetLabels)
    return presetLabels
  }, [actionData, tableBettingSettings])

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

export const PokerModalPlayerRaiseAction = memo(forwardRef((props: PokerModalPlayerRaiseActionProps, ref) => {

  const { table, onCloseModal } = props

  const store = useStores()

  const actionData = useRef<ActionData>(initialActionData)
  const raiseActionRef = useRef<View>(null)
  const textInputRef = useRef<TextInput>(null)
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

  const textInputAnimatedProps = useAnimatedProps(() => ({
    text: raiseValueAnimated.value
  } as AnimatedProps<{ text: string }>))

  Logger.log('PokerModalPlayerRaiseAction:render - ', { isEditing, raiseMin, raiseMax, stepData, gameBigBlind, sliderValue, userBalance })

  const validateRaiseValue = (value: number): number => {
    Logger.log(`PokerModalPlayerRaiseAction::validateRaiseValue - value: ${value}, actionData: ${JSON.stringify(actionData.current)}`)
    const { raiseMin, raiseMax } = actionData.current
    if (value < raiseMin) value = raiseMin
    else if (value > raiseMax) value = raiseMax

    return table.isTourney ? Math.floor(value) : value
  }

  const isRaiseActionVisible = (): boolean => isRaiseVisible.current

  const play = useCallback((): void => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
        AudioPlayer.playSound('raiseBar', true)
      }
    } catch (error) {
      Logger.log(`PokerModalPlayerRaiseAction::play - Cannot play sound, error: ${error}`)
    }
  }, [store.isAppMinimized])

  const updateRaiseValue = (value: number, isEditing = false): void => {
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

  const show = (): void => {
    isRaiseVisible.current = true
    setStackBB(table.isStackBB)
    updateRaiseValue(raiseValueRef.current)
    textInputRef.current?.blur()
    raiseActionRef.current?.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute', opacity: 1 } })
  }

  const hide = (): void => {
    isRaiseVisible.current = false
    textInputRef.current?.blur()
    raiseActionRef.current?.setNativeProps({ display: 'none', pointerEvents: 'none', style: { position: 'relative', opacity: 0 } })
  }

  const onRaiseRequest = async (): Promise<void> => {
    // when we instantly press 'Raise' button after changing slider value,
    // setState being asynchronous sometimes is not able to set the updated value and raises the previously set minimum value,
    // so using useRef which is synchronous
    const betAmount = raiseValueRef.current - (table.newGameEngine ? 0 : actionData.current.currentBetAmount)
    Logger.log(`PokerModalPlayerRaiseAction::onRaiseRequest - betAmount: ${betAmount}`)
    await table.c.gameRaiseAction(betAmount)
    hide()
  }

  const onTextInputContainerPress = (): void => {
    textInputRef.current?.focus()
  }

  const onChangeText = (text: string): void => {
    if (!text || /^[0-9]+(\.[0-9]{0,2})?$/.test(text)) {
      const value = text ? parseFloat(text) : 0
      updateRaiseValue(isStackBB ? value * gameBigBlind : value, true)
    }
  }

  const onSliderValueChange = (value: number): void => {
    textInputRef.current?.blur()
    updateRaiseValue(raiseMin + value * stepData.value)
  }

  const onSliderIncrease = (): void => {
    textInputRef.current?.blur()
    isValueChangeAllowed && updateRaiseValue(raiseValueRef.current + (0.5 * gameBigBlind))
  }

  const onSliderDecrease = (): void => {
    textInputRef.current?.blur()
    isValueChangeAllowed && updateRaiseValue(raiseValueRef.current - (0.5 * gameBigBlind))
  }

  const onTextInputFocus = (): void => {
    updateRaiseValue(raiseValueRef.current, true)
    setEditing(true)
  }

  const onTextInputBlur = (): void => {
    updateRaiseValue(raiseValueRef.current, false)
    setEditing(false)
  }

  const setData = (data: ActionData): void => {
    Logger.log(`PokerModalPlayerRaiseAction::setData - data: ${JSON.stringify(data)}`)
    const gameBigBlind = data.gameBigBlind
    const raiseDifference = data.raiseMax - data.raiseMin
    const stepValue = 0.2 * (gameBigBlind || 1)
    const stepCount = Math.ceil(raiseDifference / stepValue)
    actionData.current = data
    actionData.current.stepData = { value: stepValue, count: stepCount }
    updateRaiseValue(actionData.current.raiseMin)
    setStepData(actionData.current.stepData)
  }

  const updateStack = (): void => {
    Logger.log('PokerModalPlayerRaiseAction::updateStack - Not handled')
  }

  useEffect(() => {

    const keyboardHideListener = Keyboard.addListener(Device.isIOS ? 'keyboardWillHide' : 'keyboardDidHide', textInputRef.current?.blur)

    return (): void => keyboardHideListener?.remove()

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
              <TouchableWithoutFeedback onPress={isValueChangeAllowed ? onTextInputContainerPress : undefined}>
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
