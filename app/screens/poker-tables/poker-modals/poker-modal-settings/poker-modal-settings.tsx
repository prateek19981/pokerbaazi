import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity, RangeSlider, SliderType, SwipeModal, Switch } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { GameVariants, SnackbarStatus, ToasterPriority } from '@constants'

import { initialListSwitchItems, initialPreFlops, initialBetOptions, BUY_IN_OPTIONS, initialBuyInPreferences } from '../../../../models/poker-tables/poker-table-main'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import SettingsIcon from '../../../../screens/lobby-drawer/assets/settings-icon.svg'

import { styles } from './poker-modal-settings.styles'
import { ScrollView, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import BuyInItem from './poker-modal-settings-buy-in-item'
import { Device } from '@baazi-games/rn-utils-device'

const SLIDER_OFFSET = 42
export const SLIDER_WIDTH = Device.screenWidth - SLIDER_OFFSET

const betOptionsConfig = [
  { label: '1/5Pot', value: { numerator: 1, denominator: 5 } },
  { label: '1/4Pot', value: { numerator: 1, denominator: 4 } },
  { label: '1/3Pot', value: { numerator: 1, denominator: 3 } },
  { label: '2/5Pot', value: { numerator: 2, denominator: 5 } },
  { label: '1/2Pot', value: { numerator: 1, denominator: 2 } },
  { label: '3/5Pot', value: { numerator: 3, denominator: 5 } },
  { label: '2/3Pot', value: { numerator: 2, denominator: 3 } },
  { label: '3/4Pot', value: { numerator: 3, denominator: 4 } },
  { label: '4/5Pot', value: { numerator: 4, denominator: 5 } },
  { label: 'Pot', value: { numerator: 1, denominator: 1 } },
  { label: '1.5Pot', value: { numerator: 3, denominator: 2 } },
  { label: '2Pot', value: { numerator: 2, denominator: 1 } },
]

interface PokerModalSettingsProps {
  componentsRef: SharedComponentsRef
}

export const PokerModalSettings = forwardRef((props: PokerModalSettingsProps, ref) => {
  const store = useStores()

  const settingOptions = useRef<Array<{title: string, isSelected?: boolean, values?: string[]}>>(initialListSwitchItems).current

  const [raiseActionDisplay, setRaiseActionDisplay] = useState<'flex'|'none'>('none')
  const [raiseActionHeight, setRaiseActionHeight] = useState<number>(0)

  const preFlopSliderRef = useRef(null)
  const betOptionsSliderRef = useRef(null)
  const [preFlopList, setPreFlopList] = useState<Array<any>>(initialPreFlops)
  const [betOptionsList, setBetOptionsList] = useState<Array<any>>(initialBetOptions)

  const settingsRef = useRef(null)
  const switchRefs = useRef<Array<any>>([]).current
  const isPLO = useRef(false)

  const isTourney = store.PokerTables.activeTable?.isTourney
  const newGameEngine = store.PokerTables.activeTable?.newGameEngine
  const isTableAllInFold = store.PokerTables.activeTable?.isTableAllInFold

  const { autoTopUpEnabled, defaultBuyinEnabled } = store.AppStaticConfigStore.gameSettingsConfig
  const [buyInPreferences, setBuyInPreferences] = useState<any>(initialBuyInPreferences)

  const showBuyInPreferences = newGameEngine && !isTableAllInFold && !isTourney && (defaultBuyinEnabled || autoTopUpEnabled)
  const initialDefaultBuyInValue = buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.defaultBuyInPct

  const setValue = useRef((index: number, value: boolean) => {
    if (index === 1) {
      const newValue = store.PokerTables.activeTable?.isTourney ? 'Tourney' : 'CashGame'
      if (!settingOptions[index].values.includes(newValue)) {
        settingOptions[index].values.push(newValue)
        switchRefs[index].setValue(true)
      } else {
        settingOptions[index].values = settingOptions[index].values.filter(value => value !== newValue)
        switchRefs[index].setValue(false)
      }
    } else {
      settingOptions[index].isSelected = value
      switchRefs[index].setValue(value)
    }
  }).current

  const setPreferenceValue = useRef((index: number, value: boolean, isDefaultBuyIn: boolean) => {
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
  }).current

  const handleSliderValueChange = useRef((index: number, value: number, isMinimum?: boolean) => {
    if (buyInPreferences?.options?.[index]) {
      if (index === BUY_IN_OPTIONS.defaultBuyIn) buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].defaultBuyInPct = value
      else if (isMinimum) buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpStakeThreshold = value
      else buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpValue = value
    }
  }).current

  const setActiveButton = useRef((index, items, identifier) => {
    const copyItems = items.map(item => {
      return { ...item, isSelected: false }
    })
    copyItems[index].isSelected = true

    if (identifier === 'preFlop') {
      preFlopSliderRef.current.setValue(copyItems[index].value)
      setPreFlopList([...copyItems])
    } else {
      const betOptionIndex = betOptionsConfig.findIndex(function(items) {
        return Number(items.value.numerator) === Number(copyItems[index].value.numerator) && Number(items.value.denominator) === Number(copyItems[index].value.denominator)
      })
      betOptionsSliderRef.current.setValue(betOptionIndex + 1)
      setBetOptionsList([...copyItems])
    }
  }).current

  // FIXME: Do not use loop everytime we update value.
  const setSliderValueRaise = useRef((value, items) => {
    const newPreFlopList = [...items]
    const index = newPreFlopList.findIndex(list => list.isSelected)
    newPreFlopList[index].value = value
    setPreFlopList([...newPreFlopList])
  }).current

  const setSliderValueBet = useRef((value, label, items) => {
    const newBetOptionsList = [...items]
    const index = newBetOptionsList.findIndex(list => list.isSelected)
    newBetOptionsList[index].value = value
    newBetOptionsList[index].label = label
    setBetOptionsList([...newBetOptionsList])
  }).current

  const handleTableSetting = useRef(() => {
    const tableSettings = store.PokerTables.pokerTableSettings.currentSettings

    isPLO.current = [GameVariants['5 PLO'], GameVariants['PLO']].includes(store.PokerTables.activeTable?.gameId)

    if (store.PokerTables.activeTable) {
      const isTableAllInFold = store.PokerTables.activeTable?.isTableAllInFold
      setRaiseActionDisplay(isTableAllInFold ? 'flex' : 'none')
    }

    if (tableSettings) {
      if (tableSettings.buyInPreferences) {
        buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].isSelected = tableSettings.buyInPreferences?.options[BUY_IN_OPTIONS.defaultBuyIn].isSelected
        buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].defaultBuyInPct = tableSettings.buyInPreferences?.options[BUY_IN_OPTIONS.defaultBuyIn].defaultBuyInPct
        buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].isSelected = tableSettings.buyInPreferences?.options[BUY_IN_OPTIONS.autoTopUp].isSelected
        buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpStakeThreshold = tableSettings.buyInPreferences?.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpStakeThreshold
        buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpValue = tableSettings.buyInPreferences?.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpValue

        setBuyInPreferences({ ...buyInPreferences })
      }

      if (tableSettings.preFlop) {
        tableSettings.preFlop.forEach((item, index) => {
          const isLastItemIndex = (tableSettings.preFlop.length - 1 === index)
          if (item.isSelected) {
            preFlopSliderRef.current.setValue(item.value)
          }

          let value = `${item.value}X`
          if (isPLO.current && isLastItemIndex) {
            value = 'Pot'
          }
          item.label = value

          // If the last option was selected and game type is PLO then second last option will be the max one and be selected as well
          if (isPLO.current && item.isSelected && isLastItemIndex) {
            const secondLastItemIndex = tableSettings.preFlop.length - 2
            setActiveButton(secondLastItemIndex, tableSettings.preFlop, 'preFlop')
          }
        })

        setPreFlopList([...tableSettings.preFlop])
      }

      if (tableSettings.betOptions) {
        tableSettings.betOptions.forEach((item, index) => {
          const isLastItemIndex = (tableSettings.betOptions.length - 1 === index)
          if (item.isSelected) {
            const betOptionIndex = betOptionsConfig.findIndex(function(items) {
              return Number(items.value.numerator) === Number(item.value.numerator) && Number(items.value.denominator) === Number(item.value.denominator)
            })
            betOptionsSliderRef.current.setValue(betOptionIndex + 1)
          }

          let value = `${item.label}`
          if (isPLO.current && isLastItemIndex) {
            value = 'Pot'
          }
          item.label = value

          // If the last option was selected and game type is PLO then second last option will be the max one and be selected as well
          if (isPLO.current && item.isSelected && isLastItemIndex) {
            const secondLastItemIndex = tableSettings.betOptions.length - 2
            setActiveButton(secondLastItemIndex, tableSettings.betOptions, 'betOptions')
          }
        })

        setBetOptionsList([...tableSettings.betOptions])
      }
    }
  }).current

  const saveModalSettings = async () => {
    const tableSettings = { buyInPreferences, settingOptions, preFlop: preFlopList, betOptions: betOptionsList }
    await store.PokerTables.saveTableSettings(tableSettings)
  }

  const RenderListItem = ({ item, index }) => {
    let isSelected = item.isSelected
    if (index === 1) {
      if (typeof isTourney !== 'undefined') {
        if (isTourney && item.values.includes('Tourney'))
          isSelected = true
        if (!isTourney && item.values.includes('CashGame'))
          isSelected = true
      }
    }

    return (
      <>
        <CustomTouchableOpacity
          style={styles.ItemContainer}
          activeOpacity={1}
          disabled={item.isDisabled}
          onPress={() => setValue(index, !settingOptions[index].isSelected) }
        >
          <CustomText style={[styles.ItemText, item.isDisabled && { color: colors.palette.white86 }]}>{item.title}</CustomText>
          <Switch
            disabled={true}
            ref={ref => { switchRefs[index] = ref }}
            style={styles.SwitchStyle}
            value={isSelected}
          />
        </CustomTouchableOpacity>
        {!!item.desc && <CustomText style={[styles.ItemDesc, item.isDisabled]}>{item.desc}</CustomText>}
      </>
    )
  }

  const onModalHide = useRef(async () => {
    await saveModalSettings()

    await trackEventCleverTap(TRACK_EVENTS.DEFAULT_BUYIN_SLIDER_POSITION, store.AuthStore, {
      start: initialDefaultBuyInValue,
      stop: buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.defaultBuyInPct,
      clicked_item_section: 'game_menu'
    })
    await trackEventCleverTap(TRACK_EVENTS.AUTO_TOPUP_SLIDERS_POSITION, store.AuthStore, {
      value_topup_when: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpStakeThreshold,
      value_topup_to: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpValue,
      clicked_item_section: 'game_menu'
    })

    settingsRef.current?.hide()
  }).current

  const show = () => {
    settingsRef.current?.show()
  }

  const hide = () => {
    settingsRef.current?.hide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  const showPloMessage = useRef(() => {
    store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: `pokerTable.ploGameMessage` }, { priority: ToasterPriority.HIGH })
  }).current

  const onBetViewLayout = useRef(({ nativeEvent }) => {
    setRaiseActionHeight(nativeEvent.layout.height)
  }).current

  return (
    <SwipeModal
      tag={'PokerModalSettings'}
      ref={settingsRef}
      onBackdropPress={onModalHide}
      onModalHide={onModalHide}
      showHeader={false}
      onModalOpening={handleTableSetting}
      animationOffset={-300}
      modalStyle={styles.ModalStyle}
      containerStyle={styles.Modal}
    >
      <View style={styles.Container}>
        <View style={styles.HeaderContainer}>
          <SettingsIcon width={18} height={18} fill={colors.palette.white} />
          <CustomText style={styles.HeaderText}>Game Settings</CustomText>
        </View>
        <ScrollView style={styles.ScrollViewContainer}>
          {showBuyInPreferences && <View testID='table-settings-buy-in-preferences'>
            <CustomText testID='table-settings-buy-in-preferences-text' style={styles.BuyInPreferencesTitle}>{buyInPreferences?.title}</CustomText>
            <View style={styles.BuyInContainer}>
              {buyInPreferences?.options?.map((option: any, index: number) => <BuyInItem key={option.title} item={option} index={index} setPreferenceValue={setPreferenceValue} handleSliderValueChange={handleSliderValueChange} />)}
            </View>
          </View>}
          <View style={styles.ContentContainer}>
            <CustomText style={styles.SeparatorText}>Customised Raise Actions</CustomText>
            <View style={[styles.BettingOptionsDisabledContainer, { display: raiseActionDisplay }, raiseActionHeight && { height: raiseActionHeight }]}>
              <CustomText style={styles.BettingOptionsDisabledText}>Betting options are disabled for All-in or Fold</CustomText>
            </View>
            <View onLayout={onBetViewLayout}>
              <View style={styles.FooterContainer}>
                <CustomText style={styles.PreFlopText}>Raise</CustomText>
                <View style={styles.SliderButtonsContainer}>
                  {preFlopList.map((item, index) => (
                    <CustomTouchableOpacity
                      disabled={isPLO.current && preFlopList.length - 1 === index}
                      key={`button-${index}`}
                      style={[
                        styles.ButtonContainer,
                        item.isSelected ? styles.BorderActiveColor : styles.BorderInActiveColor,
                      ]}
                      onPress={() => {
                        if (!(isPLO.current && preFlopList.length - 1 === index)) {
                          setActiveButton(index, preFlopList, 'preFlop')
                        } else {
                          showPloMessage()
                        }
                      }}
                    >
                      <CustomText style={styles.ButtonText}>{`${item.value}X`}</CustomText>
                    </CustomTouchableOpacity>
                  ))}
                </View>
              </View>
              <View style={styles.SliderContainer}>
                <RangeSlider
                  ref={preFlopSliderRef}
                  min={2}
                  max={6}
                  sliderWidth={SLIDER_WIDTH}
                  step={0.1}
                  onValueChange={(value) => setSliderValueRaise(value, preFlopList)}
                  sliderType={SliderType.REANIMATED}
                />
              </View>
              <View style={[styles.FooterContainer, styles.FooterSecondContainer]}>
                <CustomText style={styles.PreFlopText}>Bet</CustomText>
                <View style={styles.SliderButtonsContainer}>
                  {betOptionsList.map((item, index) => (
                    <CustomTouchableOpacity
                      key={`button-${index}`}
                      style={[
                        styles.ButtonContainer,
                        item.isSelected ? styles.BorderActiveColor : styles.BorderInActiveColor,
                      ]}
                      onPress={() => {
                        if (!(isPLO.current && betOptionsList.length - 1 === index)) {
                          setActiveButton(index, betOptionsList, 'betOptions')
                        } else {
                          showPloMessage()
                        }
                      }}
                    >
                      <CustomText style={styles.ButtonText}>{item.label}</CustomText>
                    </CustomTouchableOpacity>
                  ))}
                </View>
              </View>
              <View style={styles.SliderContainer}>
                <RangeSlider
                  ref={betOptionsSliderRef}
                  sliderWidth={SLIDER_WIDTH}
                  min={1}
                  max={betOptionsConfig.length}
                  onValueChange={(value) =>
                    setSliderValueBet(
                      betOptionsConfig[value - 1].value,
                      betOptionsConfig[value - 1].label,
                      betOptionsList,
                    )
                  }
                  sliderType={SliderType.REANIMATED}
                />
              </View>
            </View>
          </View>
          <View style={[styles.ContentContainer, styles.BottomContentContainer]}>
            <CustomText style={styles.OtherSettingsText}>Other Settings</CustomText>
            {settingOptions?.map((setting, index) => <RenderListItem key={setting.title} item={setting} index={index} />)}
          </View>
        </ScrollView>
      </View>
    </SwipeModal>
  )
})
