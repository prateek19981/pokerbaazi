import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Keyboard, TouchableWithoutFeedback, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useAnimatedProps, useSharedValue } from 'react-native-reanimated'

import { AnimationType, CustomPressable, CustomReanimatedTextInput, CustomText, RangeSlider } from '@components'
import { AudioPlayer, Device, getFormattedBalance, SoundType } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { Logger } from '@services'

import { PresetButton, SliderButton } from './components'

import { PokerModalPlayerRaiseActionProps } from './poker-modal-player-raise-action.props'
import { styles } from './poker-modal-player-raise-action.styles'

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

export const PokerModalPlayerRaiseAction = observer(forwardRef((props:PokerModalPlayerRaiseActionProps, ref) => {

  const { table, onCloseModal } = props

  const store = useStores()

  const isRaiseVisible = useRef(false)
  const raiseValueAnimated = useSharedValue('0')

  const [sliderValue, setSliderValue] = useState(0)
  const [isEditing, setEditing] = useState(false)
  const [stepData, setStepData] = useState({ value: 1, count: 0 })

  const actionData = useRef<ActionData>(initialActionData)
  const raiseValueRef = useRef(0)
  const raiseActionRef = useRef(null)
  const textInputRef = useRef(null)

  const keyboardListeners = useRef({ show: null, hide: null }).current

  const { gameBigBlind = 1, raiseMin, raiseMax, userBalance } = actionData.current
  const isValueMax = raiseValueRef.current >= raiseMax && raiseValueRef.current >= Math.floor(userBalance)
  const raiseSuffix = table.isStackBB ? (isValueMax && !isEditing) ? '' : 'BB' : ''

  const textInputAnimatedProps = useAnimatedProps(() => {
    return {
      text: raiseValueAnimated.value
    }
  })

  Logger.log('PokerModalPlayerRaiseAction ==============>', { isEditing, raiseMin, raiseMax, stepData, gameBigBlind, sliderValue, userBalance })

  const validateRaiseValue = (value: number) => {
    Logger.log('validateRaiseValue', value, actionData.current)
    const { raiseMin, raiseMax } = actionData.current
    if (value < raiseMin) value = raiseMin
    else if (value > raiseMax) value = raiseMax

    return table.isTourney ? Math.floor(value) : value
  }

  const updateRaiseValue = (value: number, force = false) => {
    const { raiseMin, raiseMax, userBalance, gameBigBlind, stepData } = actionData.current
    value = isEditing ? value : validateRaiseValue(value)
    if (value !== raiseValueRef.current || force) {
      play('raiseBar')
    }
    raiseValueRef.current = value

    const isValueMax = raiseValueRef.current >= raiseMax && raiseValueRef.current >= Math.floor(userBalance)

    raiseValueAnimated.value = isEditing
      ? `${table.isStackBB ? raiseValueRef.current / gameBigBlind : raiseValueRef.current}`
      : `${
        isValueMax
          ? table.isPLO ? MAX_LABEL : ALL_IN_LABEL
          : getFormattedBalance(raiseValueRef.current, gameBigBlind, table.isStackBB).replace('BB', '')
      }`
    setSliderValue(Math.ceil((raiseValueRef.current - raiseMin) / stepData.value))
  }

  const isRaiseActionVisible = () => {
    return isRaiseVisible.current
  }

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
      updateRaiseValue(table.isStackBB ? value * gameBigBlind : value)
    }
  }

  const onKeyboardShow = () => {
    setEditing(true)
  }

  const onKeyboardHide = () => {
    setEditing(false)
    updateRaiseValue(raiseValueRef.current, true)
  }

  const onSliderValueChange = (value: number) => {
    textInputRef.current?.blur()
    updateRaiseValue(raiseMin + value * stepData.value)
  }

  const onSliderIncrease = () => {
    textInputRef.current?.blur()
    updateRaiseValue(raiseValueRef.current + (0.5 * gameBigBlind))
  }

  const onSliderDecrease = () => {
    textInputRef.current?.blur()
    updateRaiseValue(raiseValueRef.current - (0.5 * gameBigBlind))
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
    updateRaiseValue(raiseValueRef.current, true)
    textInputRef.current?.blur()
    raiseActionRef.current?.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute', opacity: 1 } })
  }

  const hide = () => {
    isRaiseVisible.current = false
    textInputRef.current?.blur()
    raiseActionRef.current?.setNativeProps({ display: 'none', pointerEvents: 'none', style: { position: 'relative', opacity: 0 } })
  }

  useEffect(() => {
    if (Device.isIOS) {
      keyboardListeners.show = Keyboard.addListener('keyboardWillShow', onKeyboardShow)
      keyboardListeners.hide = Keyboard.addListener('keyboardWillHide', onKeyboardHide)
    } else {
      keyboardListeners.show = Keyboard.addListener('keyboardDidShow', onKeyboardShow)
      keyboardListeners.hide = Keyboard.addListener('keyboardDidHide', onKeyboardHide)
    }

    return () => {
      keyboardListeners.show?.remove()
      keyboardListeners.hide?.remove()
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide, setData, isRaiseActionVisible, updateStack }))

  return (
    <View ref={raiseActionRef} style={styles.Container}>
      <CustomPressable animated={false} onPress={onCloseModal}>
        <View style={styles.SubContainer}>
          <View style={styles.ButtonContainer}>
            <View style={styles.RaiseMultipleContainer}>
              <PresetLabels table={table} actionData={actionData.current} onPresetButtonPress={updateRaiseValue} />
            </View>
            <TouchableWithoutFeedback onPress={onTextInputContainerPress}>
              <View style={styles.RaiseContainer}>
                <View style={styles.SliderTextContainer}>
                  <CustomReanimatedTextInput
                    ref={textInputRef}
                    testID="game-table-raise-bar-input"
                    keyboardType={'number-pad'}
                    returnKeyType={'done'}
                    style={styles.InputContainer}
                    onChangeText={onChangeText}
                    underlineColorAndroid={null}
                    editable={true}
                    animatedProps={textInputAnimatedProps}
                  />
                   {raiseSuffix ? <CustomText style={styles.InputText}>{raiseSuffix}</CustomText> : null}
                </View>
                <View style={styles.SliderContainer}>
                  <RangeSlider
                    activeColor={colors.palette.blue}
                    inActiveColor={colors.palette.grey36}
                    horizontal={false}
                    sliderMin={0}
                    sliderMax={stepData.count}
                    handleSize={25}
                    barWidth={6}
                    snapping={true}
                    value={sliderValue}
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
