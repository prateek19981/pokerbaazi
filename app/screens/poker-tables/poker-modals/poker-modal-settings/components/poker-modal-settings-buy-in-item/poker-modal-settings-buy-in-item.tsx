import React, { useRef, useState, JSX } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, RangeSlider, SliderType, Switch, Tooltip } from '@components'
import { colors } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

import { BUY_IN_OPTIONS, BuyInPreferencesOption } from '../../../../../../models/poker-tables/poker-table-main'
import { styles } from './poker-modal-settings-buy-in-item.styles'
import { getImage } from '@assets'
import { RangeSliderReanimatedRef } from 'app/components/range-slider/range-slider.reanimated/range-slider.reanimated'

interface PokerModalSettingsBuyInItemProps {
  item: BuyInPreferencesOption
  index: number
  sliderWidth: number
  setPreferenceValue: (index: number, isSelected: boolean, isDefaultBuyIn: boolean) => void
  handleSliderValueChange: (index: number, value: number | string, isMinimum?: boolean) => void
}

export const PokerModalSettingsBuyInItem = (props: PokerModalSettingsBuyInItemProps): JSX.Element => {
  const { item, index, sliderWidth, setPreferenceValue, handleSliderValueChange } = props
  const store = useStores()
  const { autoTopUpEnabled, defaultBuyinEnabled } = store.AppStaticConfigStore.gameSettingsConfig

  const sliderRef = useRef<RangeSliderReanimatedRef>(null)
  const isDefaultBuyIn = index === BUY_IN_OPTIONS.defaultBuyIn
  const infoText = isDefaultBuyIn ? 'Configure your buy-in rules for every cash game table' : 'Configure your top up requirements to reload your stack based on your needs'
  const [isSelected, setIsSelected] = useState<boolean>(item.isSelected)

  if (isDefaultBuyIn && !defaultBuyinEnabled) return <></>
  if (!isDefaultBuyIn && !autoTopUpEnabled) return <></>

  const handleInfoTrackEvents = (defaultBuyIn: boolean): void => {
    trackEventCleverTap(defaultBuyIn ? TRACK_EVENTS.DEFAULT_BUYIN_INFO : TRACK_EVENTS.AUTO_TOPUP_INFO, store.AuthStore, {
      clicked_item_section: 'game_menu'
    })
  }

  const updateBuyInPreferences = (): void => {
    setIsSelected(item.isSelected)
    isDefaultBuyIn && sliderRef.current?.setValue(item.defaultBuyInPct as number)
  }

  const handleOnPress = (): void => {
    setPreferenceValue(index, !isSelected, isDefaultBuyIn)
    setIsSelected(selected => !selected)
  }

  return (
    <View
      style={styles.BuyInPreferenceContainer}
      key={item.title}
      onLayout={updateBuyInPreferences}
    >
      <CustomTouchableOpacity
        style={styles.BuyInItemContainer}
        activeOpacity={1}
        onPress={handleOnPress}
      >
        <View style={styles.SettingsIconTitleContainer} testID={isDefaultBuyIn ? 'table-settings-default-buy-in' : 'table-settings-auto-topup'}>
          <CustomText style={styles.SettingsTitleText}>{item.title}</CustomText>
          <Tooltip
            skipAndroidStatusBar={true}
            pointerColor={colors.palette.black00}
            containerStyle={styles.InfoView}
            backgroundColor={colors.palette.black00}
            overlayColor={colors.palette.transparent}
            onOpen={() => handleInfoTrackEvents(isDefaultBuyIn)}
            popover={<CustomText style={styles.InfoText}>{infoText}</CustomText>}
          >
            <CustomImage style={styles.BuyInPreferenceInfoIcon} source={getImage('image_info')} />
          </Tooltip>
        </View>
        <Switch value={isSelected} disabled={true} />
      </CustomTouchableOpacity>
      {!!item.desc && <CustomText style={styles.ItemDesc}>{item.desc}</CustomText>}
      {isSelected && <>
        <View style={styles.SliderContainer}>
          <RangeSlider
            single={isDefaultBuyIn}
            sliderWidth={sliderWidth}
            ref={sliderRef}
            min={0}
            max={100}
            step={10}
            minIntValue={isDefaultBuyIn ? 10 : item.autoTopUpStakeThreshold}
            maxIntValue={isDefaultBuyIn ? undefined : item.autoTopUpValue}
            rangeValue={isDefaultBuyIn ? item.defaultBuyInPct : undefined}
            sliderId={isDefaultBuyIn ? 'default-buy-in' : 'auto-top-up'}
            unit={'%'}
            thumbWidth={34}
            thumbHeight={22}
            barHeight={6}
            sliderType={SliderType.REANIMATED}
            editable={false}
            showMinValue={true}
            showMaxValue={true}
            isDarkTheme={true}
            onValueChange={(value, isMinimum) => handleSliderValueChange(index, value, isMinimum)}
            maxThumb={'image_reanimated_thumb_slider'}
          />
        </View>
      </>}
    </View>
  )
}
