import React, { forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { ModalAnimation, ModalType, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'

import { CustomPressable, CustomText, SwipeModal } from '@components'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { IBetOptionsSettings, PokerModalSettingsBasicOptions, PokerModalSettingsBetOptions, PokerModalSettingsBuyInPreference, PokerModalSettingsBuyInPreferenceRef } from './components'
import {
  BUY_IN_OPTIONS,
  BuyInPreferences,
  initialBetOptions,
  initialBuyInPreferences,
  initialListSwitchItems,
  initialPreFlops,
  PokerTableSettingOptions,
  PokerTableType
} from '../../../../models/poker-tables/poker-table-main'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import SettingsIcon from '../../../../screens/lobby-drawer/assets/settings-icon.svg'

import { styles } from './poker-modal-settings.styles'

const SLIDER_OFFSET = 74
const SLIDER_WIDTH = Device.screenWidth - SLIDER_OFFSET

export enum TAB_ITEMS {
  NONE = 'none',
  BASIC = 'Basic',
  BUY_IN = 'Buy-in',
  BETTING_OPTIONS = 'Betting Options'
}

interface PokerModalSettingsProps {
  componentsRef: SharedComponentsRef
}

interface SettingsData {
  selectedTab: TAB_ITEMS
  activeTable: PokerTableType | null
}
export interface SettingsRef {
  show: (tab?: TAB_ITEMS) => void
  hide: () => void
}

const InitialSettingsData: SettingsData = {
  selectedTab: TAB_ITEMS.NONE,
  activeTable: null
}

export const PokerModalSettings = forwardRef((_props: PokerModalSettingsProps, ref) => {
  const store = useStores()

  const { autoTopUpEnabled, defaultBuyinEnabled } = store.AppStaticConfigStore.gameSettingsConfig

  const [settingsData, setSettingsData] = useState(InitialSettingsData)

  const { isTourney, newGameEngine, isTableAllInFold } = settingsData?.activeTable || {}

  const settingsRef = useRef<SwipeModalRef>(null)
  const buyInPreferenceRef = useRef<PokerModalSettingsBuyInPreferenceRef>(null)
  const initialDefaultBuyInRef = useRef<number | null>(null)
  const tableSettingsRef = useRef<PokerTableSettingOptions>({
    buyInPreferences: initialBuyInPreferences,
    preFlop: initialPreFlops,
    betOptions: initialBetOptions,
    settingOptions: initialListSwitchItems
  }).current

  const showBuyInPreferences = newGameEngine && !isTableAllInFold && !isTourney && (defaultBuyinEnabled || autoTopUpEnabled)

  const loadTableSettings = (tab: TAB_ITEMS = TAB_ITEMS.BASIC): void => {
    if (!store?.PokerTables?.activeTable) return // fix for NGEB-5924
    const { buyInPreferences, preFlop, betOptions, settingOptions } = store.PokerTables.pokerTableSettings.currentSettings
    tableSettingsRef.buyInPreferences = buyInPreferences
    tableSettingsRef.preFlop = preFlop
    tableSettingsRef.betOptions = betOptions
    tableSettingsRef.settingOptions = settingOptions

    initialDefaultBuyInRef.current = tableSettingsRef.buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.defaultBuyInPct || null
    buyInPreferenceRef.current?.loadSettings()

    const { isTourney, newGameEngine, isTableAllInFold } = store.PokerTables.activeTable
    const showBuyInPreferences = newGameEngine && !isTableAllInFold && !isTourney && (defaultBuyinEnabled || autoTopUpEnabled)

    setSettingsData({
      selectedTab: tab === TAB_ITEMS.BUY_IN && !showBuyInPreferences ? TAB_ITEMS.BASIC : tab,
      activeTable: store.PokerTables.activeTable
    })
  }

  const saveModalSettings = async (): Promise<void> => {
    await store.PokerTables.saveTableSettings(tableSettingsRef)
  }

  const onBuyInPreferenceUpdated = (value: BuyInPreferences): void => {
    tableSettingsRef.buyInPreferences = value
  }

  const onBettingOptionsUpdated = (value: IBetOptionsSettings): void => {
    tableSettingsRef.preFlop = value.preFlop
    tableSettingsRef.betOptions = value.betOptions
  }

  const onModalHide = async (): Promise<void> => {
    await saveModalSettings()
    await trackEventCleverTap(TRACK_EVENTS.DEFAULT_BUYIN_SLIDER_POSITION, store.AuthStore, {
      start: initialDefaultBuyInRef.current,
      stop: tableSettingsRef.buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.defaultBuyInPct,
      clicked_item_section: 'game_menu'
    })
    await trackEventCleverTap(TRACK_EVENTS.AUTO_TOPUP_SLIDERS_POSITION, store.AuthStore, {
      value_topup_when: tableSettingsRef.buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpStakeThreshold,
      value_topup_to: tableSettingsRef.buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpValue,
      clicked_item_section: 'game_menu'
    })
    setSettingsData(InitialSettingsData)
  }

  const show = useCallback((tab: TAB_ITEMS = TAB_ITEMS.BASIC) => {
    const { buyInPreferences, preFlop, betOptions, settingOptions } = store.PokerTables.pokerTableSettings.currentSettings
    tableSettingsRef.buyInPreferences = buyInPreferences
    tableSettingsRef.preFlop = preFlop
    tableSettingsRef.betOptions = betOptions
    tableSettingsRef.settingOptions = settingOptions

    initialDefaultBuyInRef.current = tableSettingsRef.buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.defaultBuyInPct as number
    buyInPreferenceRef.current?.loadSettings()

    const showPreferences = newGameEngine && !isTableAllInFold && !isTourney && (defaultBuyinEnabled || autoTopUpEnabled)

    setSettingsData({
      selectedTab: tab === TAB_ITEMS.BUY_IN && !showPreferences ? TAB_ITEMS.BASIC : tab,
      activeTable: store.PokerTables.activeTable as PokerTableType
    })

    if (tab !== TAB_ITEMS.NONE) {
      settingsRef.current?.show()
    }
  }, [autoTopUpEnabled, defaultBuyinEnabled, isTableAllInFold, isTourney, newGameEngine, store.PokerTables.activeTable, store.PokerTables.pokerTableSettings.currentSettings, tableSettingsRef])

  const hide = useRef(() => {
    settingsRef.current?.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const setSelectedTab = useCallback((selectedTab: TAB_ITEMS) => {
    setSettingsData({
      activeTable: settingsData.activeTable,
      selectedTab
    })
  }, [settingsData])

  const SettingsTabs = useMemo(() => {
    const { isOFC } = settingsData?.activeTable || {}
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
  }, [setSelectedTab, settingsData?.activeTable, settingsData.selectedTab, showBuyInPreferences])

  const TabContent = useMemo(() => {
    switch (settingsData.selectedTab) {
      case TAB_ITEMS.BASIC:
        return <PokerModalSettingsBasicOptions activeTable={settingsData.activeTable} isInteractiveRitEnabled={store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled} settingOptions={tableSettingsRef.settingOptions} />

      case TAB_ITEMS.BUY_IN:
        return <PokerModalSettingsBuyInPreference ref={buyInPreferenceRef} activeTable={settingsData.activeTable} sliderWidth={SLIDER_WIDTH} onSettingsUpdated={onBuyInPreferenceUpdated}/>

      case TAB_ITEMS.BETTING_OPTIONS:
        return <PokerModalSettingsBetOptions activeTable={settingsData.activeTable} sliderWidth={SLIDER_WIDTH} onSettingsUpdated={onBettingOptionsUpdated}/>

      default:
        return null
    }
  }, [isTourney, settingsData])

  if (settingsData.selectedTab === TAB_ITEMS.NONE) {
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

PokerModalSettings.displayName = 'PokerModalSettings'
