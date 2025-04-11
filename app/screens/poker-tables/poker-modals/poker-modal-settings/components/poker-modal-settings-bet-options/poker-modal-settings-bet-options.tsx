import React, { useEffect, useMemo, useRef, useState, JSX } from 'react'

import { CustomText, CustomTouchableOpacity, CustomView, RangeSlider, SliderType } from '@components'
import { SnackbarStatus, ToasterPriority } from '@constants'
import { PokerTableType, useStores, BetSettingsOptions, BetOptionValue } from '@models'

import { styles } from './poker-modal-settings-bet-options.styles'
import { RangeSliderReanimatedRef } from 'app/components/range-slider/range-slider.reanimated/range-slider.reanimated'

const betOptionsConfig = [
  { label: '1/5Pot', value: { numerator: 1, denominator: 5 } },
  { label: '1/4Pot', value: { numerator: 1, denominator: 4 } },
  { label: '1/3Pot', value: { numerator: 1, denominator: 3 } },
  { label: '2/5Pot', value: { numerator: 2, denominator: 5 } },
  { label: '1/2Pot', value: { numerator: 1, denominator: 2 } },
  { label: '3/5Pot', value: { numerator: 3, denominator: 5 } },
  { label: '2/3Pot', value: { numerator: 2, denominator: 3 } },
  { label: '3/4Pot', value: { numerator: 3, denominator: 4 } },
  { label: '4/5Pot', value: { numerator: 4, denominator: 5 } },
  { label: 'Pot', value: { numerator: 1, denominator: 1 } },
  { label: '1.5Pot', value: { numerator: 3, denominator: 2 } },
  { label: '2Pot', value: { numerator: 2, denominator: 1 } }
]

export interface IBetOptionsSettings {
  preFlop: BetSettingsOptions[]
  betOptions:  BetSettingsOptions[]
}

interface PokerModalSettingsBetOptionsProps {
  activeTable: PokerTableType | null
  sliderWidth: number
  onSettingsUpdated: (data: IBetOptionsSettings) => void
}

export const PokerModalSettingsBetOptions = (props: PokerModalSettingsBetOptionsProps): JSX.Element => {

  const { activeTable, sliderWidth, onSettingsUpdated } = props
  const store = useStores()

  const currentSettings = store.PokerTables.pokerTableSettings.currentSettings

  const betOptionsSliderRef = useRef<RangeSliderReanimatedRef>(null)
  const preFlopSliderRef = useRef<RangeSliderReanimatedRef>(null)

  const [betOptions, setBetOptions] = useState(currentSettings.betOptions)
  const [preFlop, setPreFlop] = useState(currentSettings.preFlop)
  const [selectedBetOption, setSelectedBetOption] = useState(betOptions[0])
  const [selectedPreFlop, setSelectedPreFlop] = useState(preFlop[0])

  const { isTableAllInFold, isPLO } = activeTable || {} as PokerTableType

  const showPloMessage = useRef(() => {
    store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'pokerTable.ploGameMessage' }, { priority: ToasterPriority.HIGH })
  }).current

  useEffect(() => {
    selectedPreFlop?.value && preFlopSliderRef.current?.setValue(selectedPreFlop.value as number)
  }, [selectedPreFlop])

  useEffect(() => {
    const betValue = selectedBetOption?.value as BetOptionValue
    if (betValue) {
      const betOptionIndex = betOptionsConfig.findIndex((items) => (
        Number(items.value.numerator) === Number(betValue.numerator) &&
          Number(items.value.denominator) === Number(betValue.denominator)
      ))
      betOptionsSliderRef.current?.setValue(betOptionIndex + 1)
    }
  }, [selectedBetOption])

  useEffect(() => {
    const tableSettings = store.PokerTables.pokerTableSettings.currentSettings

    if (isPLO && selectedPreFlop === preFlop[preFlop.length - 1]) {
      setSelectedPreFlop(tableSettings.preFlop[tableSettings.preFlop.length - 2])
    }

    if (isPLO && selectedBetOption === betOptions[betOptions.length - 1]) {
      setSelectedBetOption(tableSettings.betOptions[tableSettings.betOptions.length - 2])
    }

  }, [activeTable])

  const PreFlopComponent = useMemo(() => {
    const onPreFlopButtonPress = (index: number): void => {
      if (isPLO && index === betOptions.length - 1) {
        showPloMessage()
      } else {
        setSelectedPreFlop(preFlop[index])
      }
    }

    const onPreFlopSliderValueChange = (value: number): void => {
      selectedPreFlop.value = value
      const newPreFlop = [...preFlop]
      setPreFlop(newPreFlop)
      onSettingsUpdated({ preFlop: newPreFlop, betOptions })
    }

    return (
      <>
        <CustomView style={styles.PreFlopContainer}>
          <CustomText style={styles.SliderHeaderText}>Raise</CustomText>
          <CustomView style={styles.SliderButtonsContainer}>
            {preFlop.map((item, index) => {
              const isLastItem = index === betOptions.length - 1
              const selected = item === selectedPreFlop
              return (
                <CustomTouchableOpacity
                  key={`button-${index}`}
                  style={selected ? styles.ButtonContainerSel : styles.ButtonContainerUnsel}
                  onPress={() => onPreFlopButtonPress(index)}
                >
                  <CustomText style={selected ? styles.ButtonTextSel : styles.ButtonTextUnsel}>{isPLO && isLastItem ? 'Pot' : `${item.value}X`}</CustomText>
                </CustomTouchableOpacity>
              )
            })}
          </CustomView>
        </CustomView>
        <CustomView style={styles.SliderContainer}>
          <RangeSlider
            ref={preFlopSliderRef}
            min={2}
            max={6}
            sliderWidth={sliderWidth}
            step={0.1}
            thumbWidth={34}
            thumbHeight={22}
            barHeight={6}
            onValueChange={onPreFlopSliderValueChange}
            maxThumb={'image_reanimated_thumb_slider'}
            sliderType={SliderType.REANIMATED}
          />
        </CustomView>
      </>
    )
  }, [preFlop, sliderWidth, isPLO, betOptions, selectedPreFlop])

  const BetOptionsComponent = useMemo(() => {
    const onBetOptionButtonPress = (index: number): void => {
      if (isPLO && index === betOptions.length - 1) {
        showPloMessage()
      } else {
        setSelectedBetOption(betOptions[index])
      }
    }

    const onBetOptionsSliderValueChange = (sliderValue: number): void => {
      const newBetValue = betOptionsConfig[sliderValue - 1]
      selectedBetOption.value = newBetValue.value
      selectedBetOption.label = newBetValue.label
      const newBetOptions = [...betOptions]
      onSettingsUpdated({ preFlop, betOptions: newBetOptions })
      setBetOptions(newBetOptions)
    }

    return <>
      <CustomView style={styles.BetOptionsContainer}>
        <CustomText style={styles.SliderHeaderText}>Bet</CustomText>
        <CustomView style={styles.SliderButtonsContainer}>
          {betOptions.map((item, index) => {
            const isLastItem = index === betOptions.length - 1
            const selected = item === selectedBetOption
            return (
              <CustomTouchableOpacity
                key={`button-${index}`}
                style={selected ? styles.ButtonContainerSel : styles.ButtonContainerUnsel}
                onPress={() => onBetOptionButtonPress(index)}
              >
                <CustomText style={selected ? styles.ButtonTextSel : styles.ButtonTextUnsel}>{isPLO && isLastItem ? 'Pot' : item.label}</CustomText>
              </CustomTouchableOpacity>
            )
          })}
        </CustomView>
      </CustomView>
      <CustomView style={styles.SliderContainer}>
        <RangeSlider
          ref={betOptionsSliderRef}
          sliderWidth={sliderWidth}
          min={1}
          thumbWidth={34}
          thumbHeight={22}
          barHeight={6}
          max={betOptionsConfig.length}
          onValueChange={onBetOptionsSliderValueChange}
          sliderType={SliderType.REANIMATED}
          maxThumb={'image_reanimated_thumb_slider'}
        />
      </CustomView>
    </>
  }, [betOptions, sliderWidth, isPLO, selectedBetOption, preFlop])

  return (
    <CustomView style={styles.Container}>
      {PreFlopComponent}
      {BetOptionsComponent}
      {isTableAllInFold
        ? (
          <CustomView style={styles.BettingOptionsDisabledContainer}>
            <CustomText style={styles.BettingOptionsDisabledText}>
              Betting options are disabled for All-in or Fold
            </CustomText>
          </CustomView>
        )
        : null}
    </CustomView>
  )
}
