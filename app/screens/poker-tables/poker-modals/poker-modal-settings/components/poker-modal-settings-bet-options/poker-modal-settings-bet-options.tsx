import React, { useEffect, useMemo, useRef, useState, JSX } from 'react'

import { CustomText, CustomTouchableOpacity, CustomView, RangeSlider, SliderType } from '@components'
import { BET_OPTIONS_CONFIG, getBetOptionIndex, SnackbarStatus, TABLE_SETTINGS_SLIDER_WIDTH, ToasterPriority } from '@constants'
import { PokerTableType, useStores, BETTING_SETTINGS_OPTIONS } from '@models'

import { styles } from './poker-modal-settings-bet-options.styles'
import { RangeSliderReanimatedRef } from 'app/components/range-slider/range-slider.reanimated/range-slider.reanimated'

const preFlopMenu = [
  { key: BETTING_SETTINGS_OPTIONS.PRE_FLOP_FIRST },
  { key: BETTING_SETTINGS_OPTIONS.PRE_FLOP_SECOND },
  { key: BETTING_SETTINGS_OPTIONS.PRE_FLOP_THIRD, isLast: true }
]

const betMenu = [
  { key: BETTING_SETTINGS_OPTIONS.BETTING_FIRST, numeratorKey: BETTING_SETTINGS_OPTIONS.BETTING_FIRST_NUMERATOR, denominatorKey: BETTING_SETTINGS_OPTIONS.BETTING_FIRST_DENOMINATOR },
  { key: BETTING_SETTINGS_OPTIONS.BETTING_SECOND, numeratorKey: BETTING_SETTINGS_OPTIONS.BETTING_SECOND_NUMERATOR, denominatorKey: BETTING_SETTINGS_OPTIONS.BETTING_SECOND_DENOMINATOR },
  { key: BETTING_SETTINGS_OPTIONS.BETTING_THIRD, numeratorKey: BETTING_SETTINGS_OPTIONS.BETTING_THIRD_NUMERATOR, denominatorKey: BETTING_SETTINGS_OPTIONS.BETTING_THIRD_DENOMINATOR, isLast: true }
]

interface PokerModalSettingsBetOptionsProps {
  activeTable: PokerTableType | null
  settingOptions: TableBettingSettingType
  sliderWidth?: number
}

export const PokerModalSettingsBetOptions = (props: PokerModalSettingsBetOptionsProps): JSX.Element => {

  const { activeTable, settingOptions, sliderWidth = TABLE_SETTINGS_SLIDER_WIDTH } = props
  const store = useStores()

  const betOptionsSliderRef = useRef<RangeSliderReanimatedRef>(null)
  const preFlopSliderRef = useRef<RangeSliderReanimatedRef>(null)

  const [preFlopOptions, setPreFlopOptions] = useState<TableBettingPreFlopSettingMenuType[]>(preFlopMenu.map((item) => ({
    ...item,
    value: settingOptions[item.key],
    label: `${settingOptions[item.key]}X`
  })))

  const [betOptions, setBetOptions] = useState<TableBettingBetSettingMenuType[]>(betMenu.map((item) => {
    const numerator = settingOptions[item.numeratorKey]
    const denominator = settingOptions[item.denominatorKey]
    return {
      ...item,
      numerator,
      denominator,
      label: numerator === denominator ? 'Pot' : `${numerator}/${denominator} Pot`
    }
  }))

  const [selectedPreFlop, setSelectedPreFlop] = useState(preFlopOptions[0])
  const [selectedBetOption, setSelectedBetOption] = useState(betOptions[0])

  const { isTableAllInFold, isPLO } = activeTable || {} as PokerTableType

  const showPloMessage = useRef(() => {
    store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'pokerTable.ploGameMessage' }, { priority: ToasterPriority.HIGH })
  }).current

  useEffect(() => {
    selectedPreFlop?.value && preFlopSliderRef.current?.setValue(selectedPreFlop.value as number)
  }, [selectedPreFlop])

  useEffect(() => {
    if (selectedBetOption) {
      const betOptionIndex = getBetOptionIndex(selectedBetOption.numerator, selectedBetOption.denominator)
      betOptionsSliderRef.current?.setValue(betOptionIndex + 1)
    }
  }, [selectedBetOption])

  useEffect(() => {
    if (isPLO && selectedPreFlop.isLast) {
      setSelectedPreFlop(preFlopOptions[preFlopOptions.length - 2])
    }

    if (isPLO && selectedBetOption.isLast) {
      setSelectedBetOption(betOptions[betOptions.length - 2])
    }

  }, [activeTable])

  const PreFlopComponent = useMemo(() => {
    const onPreFlopButtonPress = (item: TableBettingPreFlopSettingMenuType): void => {
      if (isPLO && item.isLast) {
        showPloMessage()
      } else {
        setSelectedPreFlop(item)
      }
    }

    const onPreFlopSliderValueChange = (value: number): void => {
      selectedPreFlop.value = value
      settingOptions[selectedPreFlop.key] = value
      setPreFlopOptions([...preFlopOptions])
    }

    return (
      <>
        <CustomView style={styles.PreFlopContainer}>
          <CustomText style={styles.SliderHeaderText}>Raise</CustomText>
          <CustomView style={styles.SliderButtonsContainer}>
            {preFlopOptions.map((item, index) => {
              const selected = item === selectedPreFlop
              return (
                <CustomTouchableOpacity
                  key={`button-${index}`}
                  style={selected ? styles.ButtonContainerSel : styles.ButtonContainerUnsel}
                  onPress={() => onPreFlopButtonPress(item)}
                >
                  <CustomText style={selected ? styles.ButtonTextSel : styles.ButtonTextUnsel}>{isPLO && item.isLast ? 'Pot' : `${item.value}X`}</CustomText>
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
  }, [preFlopOptions, sliderWidth, isPLO, betOptions, selectedPreFlop])

  const BetOptionsComponent = useMemo(() => {
    const onBetOptionButtonPress = (item: TableBettingBetSettingMenuType): void => {
      if (isPLO && item.isLast) {
        showPloMessage()
      } else {
        setSelectedBetOption(item)
      }
    }

    const onBetOptionsSliderValueChange = (sliderValue: number): void => {
      const newBetValue = BET_OPTIONS_CONFIG[sliderValue - 1]
      selectedBetOption.numerator = newBetValue.value.numerator
      selectedBetOption.denominator = newBetValue.value.denominator
      selectedBetOption.label = newBetValue.label
      settingOptions[selectedBetOption.numeratorKey] = newBetValue.value.numerator
      settingOptions[selectedBetOption.denominatorKey] = newBetValue.value.denominator
      setBetOptions([...betOptions])
    }

    return <>
      <CustomView style={styles.BetOptionsContainer}>
        <CustomText style={styles.SliderHeaderText}>Bet</CustomText>
        <CustomView style={styles.SliderButtonsContainer}>
          {betOptions.map((item, index) => {
            const selected = item === selectedBetOption
            return (
              <CustomTouchableOpacity
                key={`button-${index}`}
                style={selected ? styles.ButtonContainerSel : styles.ButtonContainerUnsel}
                onPress={() => onBetOptionButtonPress(item)}
              >
                <CustomText style={selected ? styles.ButtonTextSel : styles.ButtonTextUnsel}>{isPLO && item.isLast ? 'Pot' : item.label}</CustomText>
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
          max={BET_OPTIONS_CONFIG.length}
          onValueChange={onBetOptionsSliderValueChange}
          sliderType={SliderType.REANIMATED}
          maxThumb={'image_reanimated_thumb_slider'}
        />
      </CustomView>
    </>
  }, [betOptions, sliderWidth, isPLO, selectedBetOption])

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
