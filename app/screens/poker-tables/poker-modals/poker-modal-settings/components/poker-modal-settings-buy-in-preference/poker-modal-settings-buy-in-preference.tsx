import React, { FC } from 'react'
import { View } from 'react-native'
import { BUY_IN_SETTINGS_OPTIONS, PokerTableType, useStores } from '@models'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { PokerModalSettingsBuyInItem } from '../poker-modal-settings-buy-in-item'
import { styles } from './poker-modal-settings-buy-in-preference.styles'

interface PokerModalSettingsBuyInPreferenceProps {
  activeTable: PokerTableType | null
  settingOptions: TableBuyInSettingType
}

export const PokerModalSettingsBuyInPreference: FC<PokerModalSettingsBuyInPreferenceProps> = (props) => {
  const { settingOptions } = props
  const store = useStores()
  const { autoTopUpEnabled, defaultBuyinEnabled } = store.AppStaticConfigStore.gameSettingsConfig

  const buyInSettingsMenu: TableBuyInSettingMenuType[] = []

  if (defaultBuyinEnabled) {
    buyInSettingsMenu.push({
      key: BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN,
      sliderKey: BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT,
      title: 'Default Buy-in',
      desc: 'If your buy-in setting is lower than the table\'s minimum, you will be seated with minimum buy-in',
      info: 'infoMessage',
      checkMessage: 'Seat me directly on the game table as per my default buy-in preference',
      defaultBuyInPct: settingOptions[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT],
      infoText: 'Configure your buy-in rules for every cash game table',
      testID: 'table-settings-default-buy-in',
      minIntValue: 10,
      rangeValue: settingOptions[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT],
      sliderId: 'default-buy-in',
      toggleEvent: TRACK_EVENTS.DEFAULT_BUYIN_TOGGLE,
      tooltipEvent: TRACK_EVENTS.DEFAULT_BUYIN_INFO,
      singleSlider: true
    })
  }
  if (autoTopUpEnabled) {
    buyInSettingsMenu.push({
      key: BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP,
      sliderKey: BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_PERCENTAGE,
      sliderMinKey: BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE,
      title: 'Auto Top-up',
      desc: 'You can only top-up if your total balance meets the table minimum buy-in criteria',
      info: 'infoMessage',
      autoTopUpStakeThreshold: settingOptions[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE],
      autoTopUpValue: settingOptions[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_PERCENTAGE],
      infoText: 'Configure your top up requirements to reload your stack based on your needs',
      testID: 'table-settings-auto-topup',
      minIntValue: settingOptions[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE],
      maxIntValue: settingOptions[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_PERCENTAGE],
      sliderId: 'auto-top-up',
      toggleEvent: TRACK_EVENTS.AUTO_TOPUP_TOGGLE,
      tooltipEvent: TRACK_EVENTS.AUTO_TOPUP_INFO,
      singleSlider: false
    })
  }

  const onToggle = (settingItem: TableBuyInSettingMenuType, isSelected: boolean): void => {
    settingOptions[settingItem.key] = isSelected
    trackEventCleverTap(settingItem.toggleEvent, store.AuthStore, {
      action: isSelected ? 'enable' : 'disable',
      clicked_item_section: 'game_menu'
    })
  }

  const onSliderValueChange = (key: string, value: number): void => {
    settingOptions[key] = value
  }

  return (
    <View testID={'table-settings-buy-in-preferences'}>
      <View style={styles.BuyInContainer}>
        {buyInSettingsMenu.map((option: TableBuyInSettingMenuType) => (
          <PokerModalSettingsBuyInItem
            key={option.key}
            item={option}
            onToggle={onToggle}
            onSliderValueChange={onSliderValueChange}
            isSelected={settingOptions[option.key]}
          />
        ))}
      </View>
    </View>
  )
}
