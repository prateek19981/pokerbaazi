import React, { useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity, RangeSlider, SliderType } from '@components'
import { SnackbarStatus, ToasterPriority } from '@constants'
import { useStores } from '@models'

import { styles } from './poker-modal-settings-bet-options.styles'
import { PokerTableView } from '../../../../../../models/poker-tables/poker-table-view'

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
  { label: '2Pot', value: { numerator: 2, denominator: 1 } },
]

interface PokerModalSettingsBetOptionsProps {
  activeTable: PokerTableView,
  sliderWidth: number
  onSettingsUpdated : (data: any) => void
}

export const PokerModalSettingsBetOptions = (props: PokerModalSettingsBetOptionsProps) => {

  const { activeTable, sliderWidth, onSettingsUpdated } = props
  const store = useStores()

  const currentSettings = store.PokerTables.pokerTableSettings.currentSettings

  const betOptionsSliderRef = useRef(null)
  const preFlopSliderRef = useRef(null)

  const [betOptions, setBetOptions] = useState(currentSettings.betOptions)
  const [preFlop, setPreFlop] = useState(currentSettings.preFlop)
  const [selectedBetOption, setSelectedBetOption] = useState(betOptions[0])
  const [selectedPreFlop, setSelectedPreFlop] = useState(preFlop[0])

  const { isTableAllInFold, isPLO } = activeTable

  const onPreFlopButtonPress = (index: number) => {
    if (isPLO && index === betOptions.length - 1) {
      showPloMessage()
    } else {
      setSelectedPreFlop(preFlop[index])
    }
  }

  const onBetOptionButtonPress = (index: number) => {
    if (isPLO && index === betOptions.length - 1) {
      showPloMessage()
    } else {
      setSelectedBetOption(betOptions[index])
    }
  }

  const onPreFlopSliderValueChange = (value: number) => {
    selectedPreFlop.value = value
    const newPreFlop = [...preFlop]
    setPreFlop(newPreFlop)
    onSettingsUpdated({ preFlop: newPreFlop, betOptions })
  }

  const onBetOptionsSliderValueChange = (sliderValue: number) => {
    const newBetValue = betOptionsConfig[sliderValue - 1]
    selectedBetOption.value = newBetValue.value
    selectedBetOption.label = newBetValue.label
    const newBetOptions = [...betOptions]
    onSettingsUpdated({ preFlop, betOptions: newBetOptions })
    setBetOptions(newBetOptions)
  }

  const showPloMessage = useRef(() => {
    store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: `pokerTable.ploGameMessage` }, { priority: ToasterPriority.HIGH })
  }).current

  useEffect(() => {
    selectedPreFlop?.value && preFlopSliderRef.current.setValue(selectedPreFlop.value)
  }, [selectedPreFlop])

  useEffect(() => {
    if (selectedBetOption?.value) {
      const betOptionIndex = betOptionsConfig.findIndex((items) => {
        return (
          Number(items.value.numerator) === Number(selectedBetOption.value.numerator) &&
          Number(items.value.denominator) === Number(selectedBetOption.value.denominator)
        )
      })
      betOptionsSliderRef.current.setValue(betOptionIndex + 1)
    }
  }, [selectedBetOption])

  useEffect(() => {
    const tableSettings = store.PokerTables.pokerTableSettings.currentSettings
    const isPLO = store.PokerTables.activeTable.isPLO

    if (isPLO && selectedPreFlop === preFlop[preFlop.length - 1]) {
      setSelectedPreFlop(tableSettings.preFlop[tableSettings.preFlop.length - 2])
    }

    if (isPLO && selectedBetOption === betOptions[betOptions.length - 1]) {
      setSelectedBetOption(tableSettings.betOptions[tableSettings.betOptions.length - 2])
    }

  }, [activeTable])

  const PreFlopComponent = useMemo(() => {
    return (
      <>
        <View style={styles.PreFlopContainer}>
          <CustomText style={styles.SliderHeaderText}>Raise</CustomText>
          <View style={styles.SliderButtonsContainer}>
            {preFlop.map((item, index) => {
              const isLastItem = index === betOptions.length - 1
              return (
                <CustomTouchableOpacity
                  key={`button-${index}`}
                  style={item === selectedPreFlop ? styles.ButtonContainer : styles.SelectedButtonContainer}
                  onPress={() => onPreFlopButtonPress(index)}
                >
                  <CustomText style={styles.ButtonText}>{isPLO && isLastItem ? 'Pot' : `${item.value}X`}</CustomText>
                </CustomTouchableOpacity>
              )
            })}
          </View>
        </View>
        <View style={styles.SliderContainer}>
          <RangeSlider
            ref={preFlopSliderRef}
            min={2}
            max={6}
            sliderWidth={sliderWidth}
            step={0.1}
            onValueChange={onPreFlopSliderValueChange}
            sliderType={SliderType.REANIMATED}
          />
        </View>
      </>
    )
  }, [preFlop, selectedPreFlop, isPLO])

  const BetOptionsComponent = useMemo(() => {
    return (
      <>
        <View style={styles.BetOptionsContainer}>
          <CustomText style={styles.SliderHeaderText}>Bet</CustomText>
          <View style={styles.SliderButtonsContainer}>
            {betOptions.map((item, index) => {
              const isLastItem = index === betOptions.length - 1
              return (
                <CustomTouchableOpacity
                  key={`button-${index}`}
                  style={item === selectedBetOption ? styles.ButtonContainer : styles.SelectedButtonContainer}
                  onPress={() => onBetOptionButtonPress(index)}
                >
                  <CustomText style={styles.ButtonText}>{isPLO && isLastItem ? 'Pot' : item.label}</CustomText>
                </CustomTouchableOpacity>
              )
            })}
          </View>
        </View>
        <View style={styles.SliderContainer}>
          <RangeSlider
            ref={betOptionsSliderRef}
            sliderWidth={sliderWidth}
            min={1}
            max={betOptionsConfig.length}
            onValueChange={onBetOptionsSliderValueChange}
            sliderType={SliderType.REANIMATED}
          />
        </View>
      </>
    )
  }, [betOptions, selectedBetOption, isPLO])

  return (
    <View style={styles.Container}>
      {PreFlopComponent}
      {BetOptionsComponent}
      {isTableAllInFold ? (
        <View style={styles.BettingOptionsDisabledContainer}>
          <CustomText style={styles.BettingOptionsDisabledText}>
            Betting options are disabled for All-in or Fold
          </CustomText>
        </View>
      ) : null}
    </View>
  )
}
