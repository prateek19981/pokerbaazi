import React, { JSX, useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTouchableOpacity, CustomView, Switch } from '@components'
import { BASIC_SETTINGS_OPTIONS, PokerTableType, useStores } from '@models'
import { getGameListType, ScrollView, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { colors } from '@theme'

import { styles } from './poker-modal-settings-basic-options.styles'
import { Logger } from '@baazi-games/rn-services-logger'

type DescriptionType = {
  key?: string
  value?: string
}

type SettingsMenuItemType = {
  key: BASIC_SETTINGS_OPTIONS
  title: string
  desc?: string
  values?: string[]
  isDisabled?: boolean
  onStateDesc?: string
  offStateDesc?: string
  descriptions?: DescriptionType[]
  onStateNote?: DescriptionType
  offStateNote?: DescriptionType
}

type BasicSettingItemProps = {
  key: BASIC_SETTINGS_OPTIONS
  item: SettingsMenuItemType
  isSelected: boolean
  onToggle: (item: SettingsMenuItemType, isSelected: boolean) => void
  settingVersion: number
}

type PokerModalSettingsBasicOptionsProps = {
  table: PokerTableType | null
  settingOptions: TableBasicSettingType
}

const BasicSettingItem = observer((props: BasicSettingItemProps) => {
  const { item, onToggle, settingVersion } = props

  Logger.log(`PokerModalSettings::PokerModalSettingsBasicOptions::BasicSettingItem - settingVersion: ${settingVersion}`)

  const [isSelected, setSelected] = useState<boolean>(props.isSelected)

  const description = item.desc ?? (item.onStateDesc && isSelected ? item.onStateDesc : item.offStateDesc)
  const descriptions = item.descriptions ?? (item.onStateNote && isSelected ? [item.onStateNote] : item.offStateNote ? [item.offStateNote] : [])

  const onItemPress = (): void => {
    const newValue = !isSelected
    onToggle(item, newValue)
    setSelected(newValue)
  }

  useEffect(() => {
    setSelected(props.isSelected)
  }, [props.isSelected])

  return (
    <CustomTouchableOpacity style={styles.ItemContainer} activeOpacity={1} disabled={item.isDisabled} onPress={onItemPress}>
      <CustomView style={styles.ItemTextContainer}>
        <CustomText style={[styles.ItemText, item.isDisabled && { color: colors.palette.white86 }]}>{item.title}</CustomText>
        {description ? <CustomText style={styles.ItemDesc}>{description}</CustomText> : null}
        {descriptions?.map((description, index) => <CustomText key={index} style={styles.ItemDesc}>
          {description.key ? <CustomText style={styles.ItemKey}>{description.key + ' '}</CustomText> : ''}
          {description.value}
        </CustomText>)}
      </CustomView>
      <Switch
        disabled={true}
        style={[styles.SwitchStyle, item.isDisabled && styles.DisabledSwitchStyle]}
        value={isSelected}
      />
    </CustomTouchableOpacity>
  )
})

export const PokerModalSettingsBasicOptions = (props: PokerModalSettingsBasicOptionsProps): JSX.Element => {
  const { settingOptions, table } = props

  const [settingVersion, setSettingVersion] = useState<number>(0)

  const store = useStores()
  const { interactiveRitConfig, gameTableConfig, evCashoutConfig } = store.AppStaticConfigStore
  const isInteractiveRitEnabled = interactiveRitConfig?.isInteractiveRitEnabled
  const isEvCashoutEnabled = evCashoutConfig?.isEvCashoutEnabled
  const isCardSortingEnabled = gameTableConfig.isCardSortingEnabled

  const state = table?.c?.gameState
  const isEvDisabledForTable = !state?.ngeGameConfig?.isEvChop
  const isRitmMDisabledForTable = table?.isTourney || state?.ngeGameConfig?.isRit || state?.ngeGameConfig?.isRit2 || state?.ngeGameConfig?.isRunItOnce || state?.ngeGameConfig?.isDoubleBoard || (state?.ngeGameConfig?.handsInBombpot === 1 && state?.ngeGameConfig.isFixedHandBombpot && state?.ngeGameConfig.bombpotInducesDoubleBoard)

  let vibrationSetting: { desc: string } | null = null
  let runItMultipleTimesSetting: { offStateNote: { key?: string; value?: string }; onStateNote: { key?: string; value?: string } } | null = null
  let evCashoutSetting: { desc: string; offStateNote: { key?: string; value?: string }; onStateNote: { key?: string; value?: string } } | null = null

  if (store.AppStaticConfigStore?.newEvIRitConfig?.isNewEvIRitUiEnabled) {
    vibrationSetting = { desc: 'Turning this off will hide the choice in the table until you decide to turn it back on.' }
    const offStateNote = {
      key: 'Note:',
      value: 'For pots above a certain value, options will be presented irrespective of your setting'
    }
    const onStateNote = {
      key: 'Note:',
      value: 'For pots below a certain value, options will not be presented irrespective of your setting'
    }
    runItMultipleTimesSetting = {
      offStateNote,
      onStateNote
    }
    evCashoutSetting = {
      desc: 'Turning this off will hide the choice in the table until you decide to turn it back on.',
      offStateNote,
      onStateNote
    }
  }

  const basicSettingsMenu = table?.isOFC
    ? [
      { key: BASIC_SETTINGS_OPTIONS.SOUNDS, title: 'Sounds', isVisible: true },
      { key: BASIC_SETTINGS_OPTIONS.VIBRATION, title: 'Vibration', isVisible: true },
      { key: BASIC_SETTINGS_OPTIONS.EMOJI_SOUNDS, title: 'Emoji Sounds', isVisible: true }
    ]
    : [
      { key: BASIC_SETTINGS_OPTIONS.SHOW_HAND_STRENGTH, title: 'Show Hand Strength', isVisible: true },
      table?.isTourney
        ? { key: BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_TOURNEY, title: 'Show Stack in BB', isVisible: true, desc: 'Hint: You can turn your stack in BB by clicking on the pot amount on the table or by long pressing your stack' }
        : { key: BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_CASH, title: 'Show Stack in BB', isVisible: true, desc: 'Hint: You can turn your stack in BB by clicking on the pot amount on the table or by long pressing your stack' },
      { key: BASIC_SETTINGS_OPTIONS.AUTO_MUCK, title: 'Muck Hand', isVisible: true },
      { key: BASIC_SETTINGS_OPTIONS.SOUNDS, title: 'Sounds', isVisible: true },
      { key: BASIC_SETTINGS_OPTIONS.EMOJI_SOUNDS, title: 'Emoji Sounds', isVisible: true },
      { key: BASIC_SETTINGS_OPTIONS.DEALER_VOICE, title: 'Dealer Voice', isVisible: true },
      { key: BASIC_SETTINGS_OPTIONS.VIBRATION, title: 'Vibration', isVisible: true, ...vibrationSetting },
      { key: BASIC_SETTINGS_OPTIONS.RUN_IT_MULTIPLE_TIMES, title: 'Run It Multiple Times', onStateDesc: 'Turning this off will run the board once', offStateDesc: 'Turning this on will give you option to run the board once, twice or twice⁺¹ if you are ahead', isDisabled: isRitmMDisabledForTable, isVisible: isInteractiveRitEnabled, ...runItMultipleTimesSetting },
      { key: BASIC_SETTINGS_OPTIONS.EV_CHOP, title: 'EV Cashout', isVisible: isEvCashoutEnabled, isDisabled: isEvDisabledForTable, ...evCashoutSetting },
      { key: BASIC_SETTINGS_OPTIONS.SORT_BY_SUIT, title: 'Sort By Suit', isVisible: isCardSortingEnabled },
      { key: BASIC_SETTINGS_OPTIONS.SORT_BY_RANK, title: 'Sort By Rank', isVisible: isCardSortingEnabled }
    ]

  const onToggle = (settingItem: SettingsMenuItemType, isSelected: boolean): void => {
    settingOptions[settingItem.key] = isSelected
    if (settingItem.key === BASIC_SETTINGS_OPTIONS.SORT_BY_SUIT && isSelected) {
      settingOptions[BASIC_SETTINGS_OPTIONS.SORT_BY_RANK] = false
      setSettingVersion((prev) => prev + 1)
    } else if (settingItem.key === BASIC_SETTINGS_OPTIONS.SORT_BY_RANK && isSelected) {
      settingOptions[BASIC_SETTINGS_OPTIONS.SORT_BY_SUIT] = false
      setSettingVersion((prev) => prev + 1)
    }

    if ([BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_CASH, BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_TOURNEY].includes(settingItem.key)) {
      store.PokerTables.formatBalance()
    } else {
      const gameState = table?.c?.gameState
      if (gameState && settingItem.key === BASIC_SETTINGS_OPTIONS.RUN_IT_MULTIPLE_TIMES) {
        trackEventCleverTap(TRACK_EVENTS.IRIT_SWITCH_ACTION, store.AuthStore, {
          table_id: table.id,
          game_type: gameState?.gameType,
          list_type: getGameListType(gameState),
          big_blind: gameState?.gameBigBlind,
          max_players: gameState?.gameNumberOfSeats,
          active_players: gameState?.userSeats?.length || 0,
          switch: isSelected ? 'On' : 'Off'
        })
      } else if (gameState && settingItem.key === BASIC_SETTINGS_OPTIONS.EV_CHOP) {
        const gameState = table?.c?.gameState
        trackEventCleverTap(TRACK_EVENTS.EV_CASHOUT_TOGGLE_CLICKED, store.AuthStore, {
          table_id: table.id,
          game_type: gameState?.gameType,
          list_type: getGameListType(gameState),
          big_blind: gameState?.gameBigBlind,
          max_players: gameState?.gameNumberOfSeats,
          active_players: gameState?.userSeats?.length || 0,
          toggle: isSelected ? 'On' : 'Off'
        })

      }
    }
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.ContentContainer}>
        {basicSettingsMenu.map((setting) =>
          setting.isVisible ? <BasicSettingItem key={setting.key} item={setting} onToggle={onToggle} isSelected={settingOptions[setting.key]} settingVersion={settingVersion} /> : null
        )}
      </View>
    </ScrollView>
  )
}
