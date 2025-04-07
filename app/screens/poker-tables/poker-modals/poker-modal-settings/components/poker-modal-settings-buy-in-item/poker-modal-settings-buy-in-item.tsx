import React, { useRef, useState, JSX } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, RangeSlider, SliderType, Switch, Tooltip } from '@components'
import { TABLE_SETTINGS_SLIDER_WIDTH } from '@constants'
import { trackEventCleverTap } from '@utils'
import { BUY_IN_SETTINGS_OPTIONS, useStores } from '@models'
import { colors } from '@theme'
import { getImage } from '@assets'

import { styles } from './poker-modal-settings-buy-in-item.styles'
import { RangeSliderReanimatedRef } from 'app/components/range-slider/range-slider.reanimated/range-slider.reanimated'

interface PokerModalSettingsBuyInItemProps {
  item: TableBuyInSettingMenuType
  isSelected: boolean
  sliderWidth?: number
  onToggle: (item: TableBuyInSettingMenuType, isSelected: boolean) => void
  onSliderValueChange: (key: string, value: number) => void
}

export const PokerModalSettingsBuyInItem = (props: PokerModalSettingsBuyInItemProps): JSX.Element => {
  const { item, sliderWidth = TABLE_SETTINGS_SLIDER_WIDTH, onToggle, onSliderValueChange } = props
  const store = useStores()

  const [isSelected, setSelected] = useState<boolean>(props.isSelected)

  const sliderRef = useRef<RangeSliderReanimatedRef>(null)
  const isDefaultBuyIn = item.key === BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN

  const handleInfoTrackEvents = (): void => {
    trackEventCleverTap(item.tooltipEvent, store.AuthStore, { clicked_item_section: 'game_menu' })
  }

  const updateBuyInPreferences = (): void => {
    isDefaultBuyIn && sliderRef.current?.setValue(item.defaultBuyInPct as number)
  }

  const onItemPress = (): void => {
    const newValue = !isSelected
    onToggle(item, newValue)
    setSelected(newValue)
  }

  return (
    <View style={styles.BuyInPreferenceContainer} key={item.title} onLayout={updateBuyInPreferences}>
      <CustomTouchableOpacity style={styles.BuyInItemContainer} activeOpacity={1} onPress={onItemPress}>
        <View style={styles.SettingsIconTitleContainer} testID={item.testID}>
          <CustomText style={styles.SettingsTitleText}>{item.title}</CustomText>
          <Tooltip
            skipAndroidStatusBar={true}
            pointerColor={colors.palette.black00}
            containerStyle={styles.InfoView}
            backgroundColor={colors.palette.black00}
            overlayColor={colors.palette.transparent}
            onOpen={handleInfoTrackEvents}
            popover={<CustomText style={styles.InfoText}>{item.infoText}</CustomText>}
          >
            <CustomImage style={styles.BuyInPreferenceInfoIcon} source={getImage('image_info')} />
          </Tooltip>
        </View>
        <Switch value={isSelected} disabled={true} />
      </CustomTouchableOpacity>
      {item.desc ? <CustomText style={styles.ItemDesc}>{item.desc}</CustomText> : null}
      {isSelected
        ? <>
          <View style={styles.SliderContainer}>
            <RangeSlider
              single={item.singleSlider}
              sliderWidth={sliderWidth}
              ref={sliderRef}
              min={0}
              max={100}
              step={10}
              minIntValue={item.minIntValue}
              maxIntValue={item.maxIntValue}
              rangeValue={item.rangeValue}
              sliderId={item.sliderId}
              unit={'%'}
              thumbWidth={34}
              thumbHeight={22}
              barHeight={6}
              sliderType={SliderType.REANIMATED}
              editable={false}
              showMinValue={true}
              showMaxValue={true}
              isDarkTheme={true}
              onValueChange={(value, isMinimum) => onSliderValueChange(isMinimum ? (item.sliderMinKey || item.sliderKey) : item.sliderKey, value)}
              maxThumb={'image_reanimated_thumb_slider'}
            />
          </View>
        </>
        : null}
    </View>
  )
}
