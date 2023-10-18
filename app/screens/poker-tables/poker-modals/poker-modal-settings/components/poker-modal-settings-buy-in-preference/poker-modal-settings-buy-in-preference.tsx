import React, { forwardRef, useImperativeHandle, useState } from 'react'
import { View } from 'react-native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

import { BUY_IN_OPTIONS } from '../../../../../../models/poker-tables'
import { PokerModalSettingsBuyInItem } from '../poker-modal-settings-buy-in-item'
import { styles } from './poker-modal-settings-buy-in-preference.styles'
import { PokerTableView } from '../../../../../../models/poker-tables/poker-table-view'

interface PokerModalSettingsBuyInPreferenceProps {
  activeTable: PokerTableView
  sliderWidth: number
  onSettingsUpdated: (data: any) => void
}

export const PokerModalSettingsBuyInPreference = forwardRef((props:PokerModalSettingsBuyInPreferenceProps, ref) => {

  const { sliderWidth, onSettingsUpdated } = props
  const store = useStores()
  const currentSettings = store.PokerTables.pokerTableSettings.currentSettings

  const [buyInPreferences, setBuyInPreferences] = useState<any>(currentSettings.buyInPreferences)

  const setPreferenceValue = (index: number, value: boolean, isDefaultBuyIn: boolean) => {
    if (buyInPreferences?.options?.[index]) {
      if (index === BUY_IN_OPTIONS.defaultBuyIn)
        buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].isSelected = value

      if (index === BUY_IN_OPTIONS.autoTopUp)
        buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].isSelected = value

      trackEventCleverTap(isDefaultBuyIn ? TRACK_EVENTS.DEFAULT_BUYIN_TOGGLE : TRACK_EVENTS.AUTO_TOPUP_TOGGLE, store.AuthStore, {
        action: value ? 'enable' : 'disable',
        clicked_item_section: 'game_menu',
      })
    }
    onSettingsUpdated({ ...buyInPreferences })
  }

  const handleSliderValueChange = (index: number, value: number, isMinimum?: boolean) => {
    if (buyInPreferences?.options?.[index]) {
      if (index === BUY_IN_OPTIONS.defaultBuyIn) buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].defaultBuyInPct = value
      else if (isMinimum) buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpStakeThreshold = value
      else buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpValue = value

      onSettingsUpdated({ ...buyInPreferences })
    }
  }

  const loadSettings = () => {
    const tableSettings = store.PokerTables.pokerTableSettings.currentSettings
    if (tableSettings.buyInPreferences) {
      buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].isSelected = tableSettings.buyInPreferences?.options[BUY_IN_OPTIONS.defaultBuyIn].isSelected
      buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].defaultBuyInPct = tableSettings.buyInPreferences?.options[BUY_IN_OPTIONS.defaultBuyIn].defaultBuyInPct
      buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].isSelected = tableSettings.buyInPreferences?.options[BUY_IN_OPTIONS.autoTopUp].isSelected
      buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpStakeThreshold = tableSettings.buyInPreferences?.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpStakeThreshold
      buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpValue = tableSettings.buyInPreferences?.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpValue

      const newSettings = { ...buyInPreferences }
      setBuyInPreferences(newSettings)
    }
  }

  useImperativeHandle(ref, () => ({ loadSettings }))

  return (
    <View testID="table-settings-buy-in-preferences">
      <View style={styles.BuyInContainer}>
        {buyInPreferences?.options?.map((option: any, index: number) => (
          <PokerModalSettingsBuyInItem
            key={option.title}
            item={option}
            index={index}
            setPreferenceValue={setPreferenceValue}
            handleSliderValueChange={handleSliderValueChange}
            sliderWidth={sliderWidth}
          />
        ))}
      </View>
    </View>
  )
})
