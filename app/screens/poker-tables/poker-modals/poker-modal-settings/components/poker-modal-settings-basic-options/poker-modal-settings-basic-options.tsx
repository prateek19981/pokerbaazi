import React, { useRef, JSX, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTouchableOpacity, CustomView, Switch, SwitchRef } from '@components'
import { PokerTableType, useStores } from '@models'
import { getGameListType, ScrollView, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { colors } from '@theme'

import { SETTINGS_OPTIONS, SettingsOption } from '../../../../../../models/poker-tables'
import { styles } from './poker-modal-settings-basic-options.styles'
import { TABLE_SPECIFICATIONS } from '../../../poker-modal-stats/components'

interface PokerModalSettingsBasicOptionsProps {
  activeTable: PokerTableType | null
  settingOptions: SettingsOption[]
  isInteractiveRitEnabled?: boolean
}

interface BasicSettingItemProps {
  index: number
  item: SettingsOption
  settingOptions: SettingsOption[]
  isDisabled?: boolean
}

const BasicSettingItem = observer((props: BasicSettingItemProps) => {
  const store = useStores()
  const table = store.PokerTables.activeTable as PokerTableType

  const { item, index, settingOptions, isDisabled = false } = props
  const desc = item.desc ?? (item.onStateDesc && item.isSelected ? item.onStateDesc : item.offStateDesc)
  const [itemDesc, setItemDesc] = useState<string | undefined>(desc)

  const switchRefs = useRef<SwitchRef | null[]>([]).current

  const isSelected = index === SETTINGS_OPTIONS.showStackInBB ? table?.isStackBB : item.isSelected
  const isItemDisabled = item.isDisabled || isDisabled

  const toggleValue = (): void => {
    if (index === SETTINGS_OPTIONS.showStackInBB) {
      store.PokerTables.formatBalance()
      switchRefs[index].setValue(!isSelected)
    } else {
      settingOptions[index].isSelected = !settingOptions[index].isSelected
      switchRefs[index].setValue(settingOptions[index].isSelected)

      if (index === SETTINGS_OPTIONS.runItMultipleTimes) {
        setItemDesc(item.isSelected ? item.onStateDesc : item.offStateDesc)
        const gameState = table?.c?.gameState
        trackEventCleverTap(TRACK_EVENTS.IRIT_SWITCH_ACTION, store.AuthStore, {
          table_id: table.id,
          game_type: gameState?.gameType,
          list_type: getGameListType(gameState),
          big_blind: gameState?.gameBigBlind,
          max_players: gameState?.gameNumberOfSeats,
          active_players: gameState?.userSeats?.length || 0,
          switch: item.isSelected ? 'On' : 'Off'
        })
      }
    }
  }

  return (
    <CustomTouchableOpacity style={styles.ItemContainer} activeOpacity={1} disabled={isItemDisabled} onPress={toggleValue}>
      <CustomView style={styles.ItemTextContainer}>
        <CustomText style={[styles.ItemText, isItemDisabled && { color: colors.palette.white86 }]}>{item.title}</CustomText>
        {!!itemDesc && <CustomText style={styles.ItemDesc}>{itemDesc}</CustomText>}
      </CustomView>
      <Switch
        disabled={true}
        ref={(ref) => {
          switchRefs[index] = ref
        }}
        style={[styles.SwitchStyle, isItemDisabled && styles.DisabledSwitchStyle]}
        value={isSelected}
      />
    </CustomTouchableOpacity>
  )
})

export const PokerModalSettingsBasicOptions = (props: PokerModalSettingsBasicOptionsProps): JSX.Element => {
  const { settingOptions, activeTable, isInteractiveRitEnabled } = props

  if (activeTable?.isOFC) {
    return (
      <ScrollView>
        <View style={styles.ContentContainer}>
          {settingOptions?.map((setting, index: number) => {
            if (setting.title === 'Sounds' || setting.title === 'Vibration')
              return <BasicSettingItem key={setting.title} item={setting} index={index} settingOptions={settingOptions} />
            else return <></>
          })}
        </View>
      </ScrollView>
    )
  }

  const state = activeTable?.c?.gameState
  const isRimtDisabled = activeTable?.isTourney || state?.ngeGameConfig?.isRit || state?.ngeGameConfig?.isRit2 || state?.ngeGameConfig?.isRunItOnce || state?.ngeGameConfig?.isDoubleBoard || (state?.ngeGameConfig.handsInBombpot === 1 && state?.ngeGameConfig.isFixedHandBombpot && state?.ngeGameConfig.bombpotInducesDoubleBoard)
  return (
    <ScrollView>
      <View style={styles.ContentContainer}>
        {settingOptions?.map((setting, index: number) => {
          if (!isInteractiveRitEnabled && setting.title === TABLE_SPECIFICATIONS.RUN_IN_TWICE.value) {
            return null
          }
          return <BasicSettingItem key={setting.title} item={setting} isDisabled={isRimtDisabled && setting.title === TABLE_SPECIFICATIONS.RUN_IN_TWICE.value} index={index} settingOptions={settingOptions} />
        })}
      </View>
    </ScrollView>
  )
}
