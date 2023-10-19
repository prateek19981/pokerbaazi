import React, { forwardRef, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { ModalAnimation, ModalType } from '@baazi-games/rn-components-swipe-modal'

import { CustomPressable, CustomText, SwipeModal } from '@components'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { PokerModalSettingsBasicOptions, PokerModalSettingsBetOptions, PokerModalSettingsBuyInPreference } from './components'
import { BUY_IN_OPTIONS, initialBetOptions, initialBuyInPreferences, initialListSwitchItems, initialPreFlops } from '../../../../models/poker-tables/poker-table-main'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import SettingsIcon from '../../../../screens/lobby-drawer/assets/settings-icon.svg'

import { styles } from './poker-modal-settings.styles'

const SLIDER_OFFSET = 42
const SLIDER_WIDTH = Device.screenWidth - SLIDER_OFFSET

export enum TAB_ITEMS {
  NONE = 'none',
  BASIC = 'Basic',
  BUY_IN ='Buy-in',
  BETTING_OPTIONS = 'Betting Options'
}

interface PokerModalSettingsProps {
  componentsRef: SharedComponentsRef
}

export const PokerModalSettings = forwardRef((_props: PokerModalSettingsProps, ref) => {
  const store = useStores()

  const { autoTopUpEnabled, defaultBuyinEnabled } = store.AppStaticConfigStore.gameSettingsConfig

  const [selectedTab, setSelectedTab] = useState<any>(TAB_ITEMS.NONE)
  const [activeTable, setActiveTable] = useState<any>(null)
  const [isVisible, setVisible] = useState<boolean>(false)
  const { isTourney, newGameEngine, isTableAllInFold } = activeTable || {}

  const settingsRef = useRef(null)
  const buyInPreferenceRef = useRef(null)
  const initialDefaultBuyInRef = useRef(null)
  const tableSettingsRef = useRef({
    buyInPreferences: initialBuyInPreferences,
    preFlop: initialPreFlops,
    betOptions: initialBetOptions,
    settingOptions: initialListSwitchItems,
  }).current

  const showBuyInPreferences = newGameEngine && !isTableAllInFold && !isTourney && (defaultBuyinEnabled || autoTopUpEnabled)

  const loadTableSettings = () => {
    const { buyInPreferences, preFlop, betOptions, settingOptions } = store.PokerTables.pokerTableSettings.currentSettings
    tableSettingsRef.buyInPreferences = buyInPreferences
    tableSettingsRef.preFlop = preFlop
    tableSettingsRef.betOptions = betOptions
    tableSettingsRef.settingOptions = settingOptions

    initialDefaultBuyInRef.current = tableSettingsRef.buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.defaultBuyInPct
    buyInPreferenceRef.current?.loadSettings()

    setActiveTable(store.PokerTables.activeTable)

    const { isTourney, newGameEngine, isTableAllInFold } = store.PokerTables.activeTable
    const showBuyInPreferences = newGameEngine && !isTableAllInFold && !isTourney && (defaultBuyinEnabled || autoTopUpEnabled)
    if (selectedTab === TAB_ITEMS.BUY_IN && !showBuyInPreferences) setSelectedTab(TAB_ITEMS.BASIC)
  }

  const saveModalSettings = async () => {
    await store.PokerTables.saveTableSettings(tableSettingsRef)
  }

  const onBuyInPreferenceUpdated = (value: any) => {
    tableSettingsRef.buyInPreferences = value
  }

  const onBettingOptionsUpdated = (value: any) => {
    tableSettingsRef.preFlop = value.preFlop
    tableSettingsRef.betOptions = value.betOptions
  }

  const onModalHide = async () => {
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

    settingsRef.current?.hide()
    setSelectedTab(TAB_ITEMS.NONE)
    setVisible(false)
  }

  const show = useRef((tab: TAB_ITEMS = TAB_ITEMS.BASIC) => {
    setSelectedTab(tab)
    setVisible(true)
  }).current

  const hide = useRef(() => {
    settingsRef.current?.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const SettingsTabs = useMemo(() => {
    const tabs = [TAB_ITEMS.BASIC]
    if (showBuyInPreferences) tabs.push(TAB_ITEMS.BUY_IN)
    tabs.push(TAB_ITEMS.BETTING_OPTIONS)

    return (
      <>
        <View style={styles.TabContainer}>
          {tabs.map((item) => (
            <CustomPressable useRn={true} key={`theme-tab-${item}`} style={styles.Tabs} onPress={() => setSelectedTab(item)}>
              <CustomText style={styles.TabItems}>{item}</CustomText>
              {item === selectedTab ? <View style={styles.BlueBarView} /> : null}
            </CustomPressable>
          ))}
        </View>
      </>
    )
  }, [selectedTab, showBuyInPreferences])

  const TabContent = useMemo(() => {
    switch (selectedTab) {
      case TAB_ITEMS.BASIC:
        return <PokerModalSettingsBasicOptions activeTable={activeTable} settingOptions={tableSettingsRef.settingOptions} />

      case TAB_ITEMS.BUY_IN:
        return <PokerModalSettingsBuyInPreference ref={buyInPreferenceRef} activeTable={activeTable} sliderWidth={SLIDER_WIDTH} onSettingsUpdated={onBuyInPreferenceUpdated}/>

      case TAB_ITEMS.BETTING_OPTIONS:
        return <PokerModalSettingsBetOptions activeTable={activeTable} sliderWidth={SLIDER_WIDTH} onSettingsUpdated={onBettingOptionsUpdated}/>

      default:
        return null
    }
  }, [selectedTab, isTourney, activeTable])

  if (!isVisible) return null

  return (
    <SwipeModal
      tag={'PokerModalSettings'}
      isVisible={true}
      ref={settingsRef}
      onBackdropPress={onModalHide}
      onModalHide={onModalHide}
      showHeader={false}
      onModalOpening={loadTableSettings}
      animationOffset={-300}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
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
