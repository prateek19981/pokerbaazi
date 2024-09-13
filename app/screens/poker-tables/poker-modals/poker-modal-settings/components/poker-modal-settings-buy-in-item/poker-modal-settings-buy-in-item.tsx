import React, { useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, RangeSlider, SliderType, Switch, Tooltip } from '@components'
import { colors } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

import { BUY_IN_OPTIONS } from '../../../../../../models/poker-tables/poker-table-main'
import { styles } from './poker-modal-settings-buy-in-item.styles'
import { getImage } from '@assets'

interface PokerModalSettingsBuyInItemProps {
  item: any
  index: number
  sliderWidth: number
  setPreferenceValue: (index: number, isSelected: boolean, isDefaultBuyIn: boolean) => void
  handleSliderValueChange: (index: number, value: number | string, isMinimum: boolean) => void
}

export const PokerModalSettingsBuyInItem = (props: PokerModalSettingsBuyInItemProps) => {
  const { item, index, sliderWidth, setPreferenceValue, handleSliderValueChange } = props
  const store = useStores()
  const { autoTopUpEnabled, defaultBuyinEnabled } = store.AppStaticConfigStore.gameSettingsConfig

  const sliderRef = useRef(null)
  const isDefaultBuyIn = index === BUY_IN_OPTIONS.defaultBuyIn
  const infoText = isDefaultBuyIn ? 'Configure your buy-in rules for every cash game table' : 'Configure your top up requirements to reload your stack based on your needs'
  const [isSelected, setIsSelected] = useState<boolean>(item.isSelected)

  if (isDefaultBuyIn && !defaultBuyinEnabled) return null
  if (!isDefaultBuyIn && !autoTopUpEnabled) return null

  const handleInfoTrackEvents = (isDefaultBuyIn: boolean) => {
    trackEventCleverTap(isDefaultBuyIn ? TRACK_EVENTS.DEFAULT_BUYIN_INFO : TRACK_EVENTS.AUTO_TOPUP_INFO, store.AuthStore, {
      clicked_item_section: 'game_menu'
    })
  }

  const updateBuyInPreferences = () => {
    setIsSelected(item.isSelected)
    isDefaultBuyIn && sliderRef.current?.setValue(item.defaultBuyInPct)
  }

  const handleOnPress = () => {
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
            maxIntValue={isDefaultBuyIn ? null : item.autoTopUpValue}
            rangeValue={isDefaultBuyIn ? item.defaultBuyInPct : null}
            sliderId={isDefaultBuyIn ? 'default-buy-in' : 'auto-top-up'}
            unit={'%'}
            thumbWidth={70}
            thumbHeight={35}
            sliderType={SliderType.REANIMATED}
            editable={false}
            showMinValue={true}
            showMaxValue={true}
            isDarkTheme={true}
            onValueChange={(value, isMinimum) => handleSliderValueChange(index, value, isMinimum)}
            maxThumb={'image_thumb_slider_gameplay'}
          />
        </View>
        {/* {!!item.checkMessage && <>
          <View style={styles.CheckboxBorder} />
          <CheckBox
            checked={item.isChecked}
            title={item.checkMessage}
            containerStyle={styles.CheckContainerStyle}
            textStyle={styles.CheckTextStyle}
            checkedIcon={<Icon name={'checkbox-checked'} size={24} color={colors.palette.whiteEA} />}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={24} color={colors.palette.whiteEA} />}
            onPress={() => {}}
          />
        </>} */}
      </>}
    </View>
  )
}
