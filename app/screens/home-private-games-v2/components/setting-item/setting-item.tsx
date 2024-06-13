import React, { memo, useRef } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomImage, CustomTouchableOpacity, RangeSlider, SliderType, Switch, Tooltip } from '@components'
import { Device } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './setting-item.style'
import { ISectionParams } from '../create-table/create-table'
import { ScrollView } from 'react-native-gesture-handler'
import { getImage } from '@assets'

interface SettingItemProps {
    item: ISectionParams
    settingsIndex: number
    handleSingleSlider?: (value: string) => void
    handleDualSlider?: (value: number, isMinimum?: boolean) => void
    handleOptionChange?: (item: ISectionParams, i: number, settingsIndex: number) => void
    handleSwitch?: (item: ISectionParams, value: boolean, settingsIndex: number) => void
}

const SettingItemComponent: React.FunctionComponent<SettingItemProps> = (props: SettingItemProps) => {
  const { item, settingsIndex, handleSingleSlider, handleDualSlider, handleOptionChange, handleSwitch } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { type } = item

  const getStakesSliderValue = (isMinValue: boolean, minValue, maxValue, single, sliderValue) => {
    const value = isMinValue ? minValue : single ? sliderValue : maxValue
    const alternateValues = ['0.5/1', '1/2', '2/5', '5/10', '10/25', '25/50', '50/100', '100/200', '250/500', '500/1000', '1000/2000']
    return `${alternateValues[Math.round(value * 100) / 100]}`
  }

  const getTextValue = (isMinValue: boolean, minValue, maxValue, single, sliderValue) => {
    const value = isMinValue ? minValue : single ? sliderValue : maxValue
    const valueText = isMinValue ? 'Min' : 'Max'
    const alternateValues = [10, 20, 30, 40, 50, 100, 150, 200]
    return `${valueText}(${alternateValues[Math.round(value * 100) / 100]}BB)`
  }

  switch (type) {
    case 'slider':
      return (
        <View key={item.title} style={styles.OptionView} >
          <View style={styles.PickerWrapper}>
            <CustomFastText style={styles.Title}>{item.title}</CustomFastText>
          </View>
          <View style={styles.RangeSliderWrapper}>
            <RangeSlider
              horizontal={true}
              min={0}
              max={item.options.length - 1}
              step={1}
              sliderWidth={Device.screenWidth - 120}
              rangeValue={item.selectedIndex}
              onValueChange={(value) => handleSingleSlider(item.options[value].value)}
              debounceDelay={0}
              sliderType={SliderType.REANIMATED}
              maxThumb={'image_thumb_slider_gameplay'}
              thumbHeight={60}
              showMaxValue={true}
              getPointerTextValue={getStakesSliderValue}
              maxLabelStyle={styles.MaxLabelStyle}
              containerStyle={styles.SliderContainer}
            />
          </View>
        </View>
      )
    case 'dualSlider':
      return (
        <View key={item.title} style={styles.OptionView} >
          <View style={styles.PickerWrapper}>
            <CustomFastText style={styles.Title}>{item.title}</CustomFastText>
          </View>
          <View style={styles.RangeSliderWrapper}>
            <RangeSlider
              single={false}
              sliderWidth={Device.screenWidth - 120}
              min={0}
              max={item.options.length - 1}
              step={1}
              minIntValue={item.selectedIndex}
              maxIntValue={item.maxBuyInIndex}
              unit={'BB'}
              sliderType={SliderType.REANIMATED}
              showMinValue={true}
              showMaxValue={true}
              isDarkTheme={true}
              thumbHeight={60}
              onValueChange={(value, isMinimum) => handleDualSlider(item.options[value].value, isMinimum)}
              maxThumb={'image_thumb_slider_gameplay'}
              minMaxIntValue={4}
              maxMinIntValue={3}
              getPointerTextValue={getTextValue}
              minLabelStyle={styles.MinLabelStyle}
              maxLabelStyle={styles.MaxLabelStyle}
            />
          </View>
        </View>
      )
    case 'buttons':
      // eslint-disable-next-line react-hooks/rules-of-hooks,no-case-declarations
      const scrollRef = useRef<ScrollView>(null)
      return (
        <View key={item.title} style={styles.OptionView} >
          <View style={styles.PickerWrapper}>
            <CustomFastText style={styles.Title}>{item.title}</CustomFastText>
          </View>
          <View style={styles.OptionsWrapper}>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} ref={scrollRef}>
              {item?.options?.map((option, index) => {
                return (
                  <CustomTouchableOpacity
                    onPress={() => {
                      const x = index === 0 ? 0 : (index - 1) * 60
                      scrollRef.current.scrollTo({ x, y: 0, animated: true })
                      handleOptionChange(item, index, settingsIndex)
                    }}
                    key={`${index + item.title}`}
                    style={[styles.CheckIconWrapper, item.selectedIndex === index && styles.ActiveCheckIconWrapper]}
                  >
                    <CustomFastText style={[styles.OptionText, item.selectedIndex === index && styles.ActiveOptionText]}>{option.label}</CustomFastText>
                  </CustomTouchableOpacity>
                ) })}
            </ScrollView>
          </View>
        </View>
      )
    default:
      return (
        <View key={item.title} style={styles.AdvancedItem}>
          <View style={styles.AdvancedSettingTitle}>
            <CustomFastText style={styles.Title}>{item.title}</CustomFastText>
            {item?.hint
              ? (
                <Tooltip
                  skipAndroidStatusBar={true}
                  containerStyle={styles.DropDownContainer}
                  backgroundColor={colors.inverseWhiteBlackColor}
                  overlayColor={colors.palette.transparent}
                  pointerColor={colors.tooltipColor}
                  popover={<CustomFastText style={styles.InfoText}>{item.hint}</CustomFastText>}
                  height={100}
                  width={260}
                >
                  <CustomImage style={styles.InfoIcon} source={getImage('image_info')} />
                </Tooltip>
                )
              : null
            }
          </View>
          <Switch
            value={item.isSelected}
            activeTrackColor={colors.palette.blue100}
            onValueChange={(value) => handleSwitch(item, value, settingsIndex)}
            isShowAnimation={true}
          />
        </View>
      )
  }
}

export const SettingItem = memo(SettingItemComponent)
