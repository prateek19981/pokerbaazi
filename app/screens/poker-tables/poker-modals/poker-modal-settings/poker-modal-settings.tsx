import React, { forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { ModalAnimation, ModalType, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'

import { CustomPressable, CustomText, SwipeModal, createLazyLoadedModal, ILazyLoadedModalChildProps, ILazyLoadedModalWrapperRef } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import {
  BASIC_SETTINGS_OPTIONS,
  BUY_IN_SETTINGS_OPTIONS,
  tableBasicSettings,
  tableBettingSettings,
  tableBuyInSettings,
  useStores
} from '@models'
import { colors } from '@theme'

import { PokerModalSettingsBasicOptions, PokerModalSettingsBetOptions, PokerModalSettingsBuyInPreference } from './components'
import { PokerTableType } from '../../../../models/poker-tables/poker-table-main'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import SettingsIcon from '../../../../screens/lobby-drawer/assets/settings-icon.svg'

import { styles } from './poker-modal-settings.styles'

export enum TAB_ITEMS {
  NONE = 'none',
  BASIC = 'Basic',
  BUY_IN = 'Buy-in',
  BETTING_OPTIONS = 'Betting Options'
}

interface PokerModalSettingsProps extends ILazyLoadedModalChildProps {
  componentsRef: SharedComponentsRef
}

interface SettingsData {
  selectedTab: TAB_ITEMS
  table: PokerTableType | null
}
export interface SettingsRef {
  show: (table: PokerTableType, tab?: TAB_ITEMS) => void
  hide: () => void
}

const InitialSettingsData: SettingsData = {
  selectedTab: TAB_ITEMS.NONE,
  table: null
}

const initialSettingsOptions: TableSettingsType = {
  tableBasicSettings: { ...tableBasicSettings },
  tableBuyInSettings: { ...tableBuyInSettings },
  tableBettingSettings: { ...tableBettingSettings }

}

const PokerModalSettingsComp = forwardRef((props: PokerModalSettingsProps, ref) => {
  const store = useStores()

  const { onModalUnmount } = props
  const { autoTopUpEnabled, defaultBuyinEnabled } = store.AppStaticConfigStore.gameSettingsConfig

  const [settingsData, setSettingsData] = useState(InitialSettingsData)

  const { isTourney, newGameEngine, isTableAllInFold } = settingsData?.table || {}

  const settingsRef = useRef<SwipeModalRef>(null)
  const tableSettingsRef = useRef<TableSettingsType>(initialSettingsOptions).current

  const showBuyInPreferences = newGameEngine && !isTableAllInFold && !isTourney && (defaultBuyinEnabled || autoTopUpEnabled)

  const onModalHide = (): void => {
    const previousDefaultBuyInPercentage = store.PokerTables.pokerTableSettings.tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE]
    const currentDefaultBuyInPercentage = tableSettingsRef.tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE]

    if (previousDefaultBuyInPercentage !== currentDefaultBuyInPercentage) {
      trackEventCleverTap(TRACK_EVENTS.DEFAULT_BUYIN_SLIDER_POSITION, store.AuthStore, {
        start: store.PokerTables.pokerTableSettings.tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT],
        stop: tableSettingsRef.tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT],
        clicked_item_section: 'game_menu'
      })
    }

    const previousAutoTopupThreadHoldPercentage = store.PokerTables.pokerTableSettings.tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE]
    const previousAutoTopupPercentage = store.PokerTables.pokerTableSettings.tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE]
    const currentAutoTopupThreadHoldPercentage = tableSettingsRef.tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE]
    const currentAutoTopupPercentage = tableSettingsRef.tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE]

    if (previousAutoTopupThreadHoldPercentage !== currentAutoTopupThreadHoldPercentage || previousAutoTopupPercentage !== currentAutoTopupPercentage) {
      trackEventCleverTap(TRACK_EVENTS.AUTO_TOPUP_SLIDERS_POSITION, store.AuthStore, {
        value_topup_when: tableSettingsRef.tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE],
        value_topup_to: tableSettingsRef.tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_PERCENTAGE],
        clicked_item_section: 'game_menu'
      })
    }

    store.PokerTables.saveTableSettings(tableSettingsRef)
    setSettingsData(InitialSettingsData)
    onModalUnmount()
  }

  const show = useCallback((table: PokerTableType, tab: TAB_ITEMS = TAB_ITEMS.BASIC) => {
    if (!table) return
    const { tableBasicSettings, tableBuyInSettings, tableBettingSettings } = store.PokerTables.pokerTableSettings
    tableSettingsRef.tableBasicSettings = { ...tableBasicSettings }
    tableSettingsRef.tableBuyInSettings = { ...tableBuyInSettings }
    tableSettingsRef.tableBettingSettings = { ...tableBettingSettings }

    if (tableSettingsRef.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SORT_BY_SUIT]) {
      tableSettingsRef.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SORT_BY_RANK] = false
    }

    const showPreferences = newGameEngine && !isTableAllInFold && !isTourney && (defaultBuyinEnabled || autoTopUpEnabled)

    setSettingsData({
      selectedTab: tab === TAB_ITEMS.BUY_IN && !showPreferences ? TAB_ITEMS.BASIC : tab,
      table
    })

    if (tab !== TAB_ITEMS.NONE) {
      settingsRef.current?.show()
    }
  }, [autoTopUpEnabled, defaultBuyinEnabled, isTableAllInFold, isTourney, newGameEngine, tableSettingsRef])

  const hide = useRef(() => {
    settingsRef.current?.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const setSelectedTab = useCallback((selectedTab: TAB_ITEMS) => {
    setSettingsData({ table: settingsData.table, selectedTab })
  }, [settingsData])

  const SettingsTabs = useMemo(() => {
    const { isOFC } = settingsData?.table || {}
    const tabs = [TAB_ITEMS.BASIC]
    if (showBuyInPreferences) tabs.push(TAB_ITEMS.BUY_IN)
    if (!isOFC) tabs.push(TAB_ITEMS.BETTING_OPTIONS)

    return (
      <View style={styles.TabContainer}>
        {tabs.map((item) => {
          const selected = item === settingsData.selectedTab
          return <CustomPressable useRn={true} key={`theme-tab-${item}`} style={styles.Tabs} onPress={() => setSelectedTab(item)}>
            <CustomText style={selected ? styles.TabItemsSel : styles.TabItemsUnsel}>{item}</CustomText>
            {selected ? <View style={styles.BlueBarView} /> : null}
          </CustomPressable>
        })}
      </View>
    )
  }, [setSelectedTab, settingsData.table, settingsData.selectedTab, showBuyInPreferences])

  const TabContent = useMemo(() => {
    switch (settingsData.selectedTab) {
      case TAB_ITEMS.BASIC:
        return <PokerModalSettingsBasicOptions table={settingsData.table} settingOptions={tableSettingsRef.tableBasicSettings} />

      case TAB_ITEMS.BUY_IN:
        return <PokerModalSettingsBuyInPreference table={settingsData.table} settingOptions={tableSettingsRef.tableBuyInSettings}/>

      case TAB_ITEMS.BETTING_OPTIONS:
        return <PokerModalSettingsBetOptions table={settingsData.table} settingOptions={tableSettingsRef.tableBettingSettings}/>

      default:
        return null
    }
  }, [isTourney, settingsData])

  if (!settingsData.table || settingsData.selectedTab === TAB_ITEMS.NONE) {
    return null
  }

  return (
    <SwipeModal
      isVisible={true}
      tag={'PokerModalSettings'}
      ref={settingsRef}
      onBackdropPress={hide}
      onModalHide={onModalHide}
      showHeader={false}
      animationOffset={-300}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
      springConfig={{ mass: 0.45 }}
    >
      <View style={styles.Container}>
        <View style={styles.HeaderContainer}>
          <SettingsIcon width={18} height={18} fill={colors.palette.white} />
          <CustomText style={styles.HeaderText}>Game Settings</CustomText>
        </View>
        {SettingsTabs}
        {TabContent}
      </View>
    </SwipeModal>
  )
})

export const PokerModalSettings = createLazyLoadedModal<PokerModalSettingsProps, ILazyLoadedModalWrapperRef>(PokerModalSettingsComp, true)
PokerModalSettings.displayName = 'PokerModalSettings'
