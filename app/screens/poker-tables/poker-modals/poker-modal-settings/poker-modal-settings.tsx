import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { FlatList, View } from 'react-native'

import { CustomText, CustomTextInput, CustomTouchableOpacity, RangeSlider, SwipeModal, Switch } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { GameVariants, SnackbarStatus, ToasterPriority } from '@constants'

import { initialListSwitchItems, initialPreFlops, initialBetOptions } from '../../../../models/poker-tables/poker-table-main'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

import { styles } from './poker-modal-settings.styles'

const ITEM_HEIGHT = 44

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
  const tableSettingsRef = useRef(null)
  const raiseActionsDisabledRef = useRef(null)
  const settingOptions = useRef<Array<{title: string, isSelected?: boolean, values?: string[]}>>(initialListSwitchItems).current

  const preFlopList = useRef(initialPreFlops)
  const preFlop = useRef<Array<View>>([]).current
  const preFlopSliderRef = useRef(null)
  const preFlopInputRef = useRef<Array<any>>([]).current

  const betOptionsList = useRef(initialBetOptions)
  const betOptions = useRef<Array<View>>([]).current
  const betOptionsSliderRef = useRef(null)
  const betOptionsInputRef = useRef<Array<any>>([]).current

  const settingsRef = useRef(null)
  const switchRefs = useRef<Array<any>>([]).current
  const isPLO = useRef(false)

  const setValue = (index: number, value: boolean) => {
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
  }

  const setActiveButton = (index, items, identifier) => {
    const copyItems = items.map(item => {
      return { ...item, isSelected: false }
    })
    copyItems[index].isSelected = true

    copyItems.forEach((item, idx) => {
      const borderColor = item.isSelected ? colors.palette.blue : colors.palette.grey
      identifier === 'preFlop'
        ? preFlop[idx]?.setNativeProps({ style: { borderColor } })
        : betOptions[idx]?.setNativeProps({ style: { borderColor } })
    })
    if (identifier === 'preFlop') {
      preFlopSliderRef.current.setValue(copyItems[index].value)
      preFlopList.current = copyItems
    } else {
      const betOptionIndex = betOptionsConfig.findIndex(function(items) {
        return Number(items.value.numerator) === Number(copyItems[index].value.numerator) && Number(items.value.denominator) === Number(copyItems[index].value.denominator)
      })
      betOptionsSliderRef.current.setValue(betOptionIndex + 1)
      betOptionsList.current = copyItems
    }
  }

  // FIXME: Do not use loop everytime we update value.
  const setSliderValueRaise = (value, items) => {
    preFlopList.current = items.map((item, index) => {
      if (item.isSelected) {
        preFlopInputRef[index]?.setNativeProps({ text: `${value}X` })
        return { ...item, value }
      } else return item
    })
  }

  const setSliderValueBet = (value, label, items) => {
    betOptionsList.current = items.map((item, index) => {
      if (item.isSelected) {
        betOptionsInputRef[index]?.setNativeProps({ text: `${label}` })
        return { ...item, value, label }
      } else return item
    })
  }

  const handleTableSetting = useRef(() => {
    tableSettingsRef.current = store.PokerTables.pokerTableSettings.currentSettings

    isPLO.current = [GameVariants['5 PLO'], GameVariants['PLO']].includes(store.PokerTables.activeTable?.gameId)

    if (store.PokerTables.activeTable) {
      const isTableAllInFold = store.PokerTables.activeTable?.isTableAllInFold
      raiseActionsDisabledRef.current?.setNativeProps({ style: { display: isTableAllInFold ? 'flex' : 'none' } })
    }

    if (tableSettingsRef.current) {
      if (tableSettingsRef.current.settingOptions) {
        tableSettingsRef.current.settingOptions.forEach((ele, index) => {
          settingOptions[index] = ele
          if (index === 1) {
            const isTourney = store.PokerTables.activeTable?.isTourney
            let selected = false

            if (typeof isTourney !== 'undefined') {
              if (isTourney && ele.values.includes('Tourney'))
                selected = true
              if (!isTourney && ele.values.includes('CashGame'))
                selected = true
            }

            switchRefs[index].setValue(selected, false)
          } else
            switchRefs[index]?.setValue(ele.isSelected, false)
        })

        preFlopList.current = tableSettingsRef.current.preFlop
        betOptionsList.current = tableSettingsRef.current.betOptions
      }

      preFlopList.current.forEach((item, index) => {
        const isLastItemIndex = (preFlopList.current.length - 1 === index)
        const lastItemIndex = preFlopList.current.length - 1
        if (item.isSelected) {
          preFlopSliderRef.current.setValue(item.value)
        }

        if (item.isSelected)
          preFlop[index]?.setNativeProps({
            style: { borderColor: colors.palette.blue },
            pointerEvents: 'auto'
          })
        else preFlop[index]?.setNativeProps({
          style: { borderColor: colors.palette.grey },
          pointerEvents: 'auto'
        })

        let value = `${item.value}X`
        if (isPLO.current && isLastItemIndex) {
          value = 'Pot'
          preFlop[lastItemIndex]?.setNativeProps({
            // pointerEvents: 'none'
          })
        }
        preFlopInputRef[index]?.setNativeProps({ text: value })

        // If the last option was selected and game type is PLO then second last option will be the max one and be selected as well
        if (isPLO.current && item.isSelected && isLastItemIndex) {
          const secondLastItemIndex = preFlopList.current.length - 2
          setActiveButton(secondLastItemIndex, preFlopList.current, 'preFlop')
        }
      })

      betOptionsList.current.forEach((item, index) => {
        const isLastItemIndex = (betOptionsList.current.length - 1 === index)
        const lastItemIndex = betOptionsList.current.length - 1
        if (item.isSelected) {
          const betOptionIndex = betOptionsConfig.findIndex(function(items) {
            return Number(items.value.numerator) === Number(item.value.numerator) && Number(items.value.denominator) === Number(item.value.denominator)
          })
          betOptionsSliderRef.current.setValue(betOptionIndex + 1)
        }

        if (item.isSelected)
          betOptions[index]?.setNativeProps({
            style: { borderColor: colors.palette.blue },
            pointerEvents: 'auto'
          })
        else betOptions[index]?.setNativeProps({
          style: { borderColor: colors.palette.grey },
          pointerEvents: 'auto'
        })

        let value = `${item.label}`
        if (isPLO.current && isLastItemIndex) {
          value = 'Pot'
          betOptions[lastItemIndex]?.setNativeProps({
            // pointerEvents: 'none'
          })
        }
        betOptionsInputRef[index]?.setNativeProps({ text: `${value}` })

        // If the last option was selected and game type is PLO then second last option will be the max one and be selected as well
        if (isPLO.current && item.isSelected && isLastItemIndex) {
          const secondLastItemIndex = betOptionsList.current.length - 2
          setActiveButton(secondLastItemIndex, betOptionsList.current, 'betOptions')
        }
      })
    }
  }).current

  const saveModalSettings = async () => {
    const tableSettings = { settingOptions, preFlop: preFlopList.current, betOptions: betOptionsList.current }
    await store.PokerTables.saveTableSettings(tableSettings)
  }

  const renderListItem = ({ item, index }) => {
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
          />
        </CustomTouchableOpacity>
        {!!item.desc && <CustomText style={[styles.ItemDesc, item.isDisabled]}>{item.desc}</CustomText>}
      </>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const onModalHide = useRef(async () => {
    await saveModalSettings()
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
    raiseActionsDisabledRef.current?.setNativeProps({ style: { height: nativeEvent.layout.height } })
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
          <View style={styles.Bar} />
          <CustomText style={styles.HeaderText}>Table Settings</CustomText>
        </View>
        <View style={styles.ContentContainer}>
          <FlatList
            keyExtractor={(item, index) => index.toString()}
            data={settingOptions}
            scrollEnabled={false}
            renderItem={renderListItem}
            getItemLayout={getItemLayout}
          />

          <CustomText style={styles.SeparatorText}>Customised Raise Actions</CustomText>
        </View>
        <View ref={raiseActionsDisabledRef} style={styles.BettingOptionsDisabledContainer}>
          <CustomText style={styles.BettingOptionsDisabledText}>Betting options are disabled for All-in or Fold</CustomText>
        </View>
        <View onLayout={onBetViewLayout}>
          <View style={styles.FooterContainer}>
            <CustomText style={styles.PreFlopText}> Raise </CustomText>

            <View style={styles.SliderButtonsContainer}>
              {preFlopList.current.map((item, index) => (
                <CustomTouchableOpacity
                  ref={(ref) => {
                    preFlop[index] = ref
                  }}
                  disabled={isPLO.current && preFlopList.current.length - 1 === index}
                  key={`button-${index}`}
                  style={[
                    styles.ButtonContainer,
                    item.isSelected ? styles.BorderActiveColor : styles.BorderInActiveColor,
                  ]}
                  onPress={() => {
                    if (!(isPLO.current && preFlopList.current.length - 1 === index)) {
                      setActiveButton(index, preFlopList.current, 'preFlop')
                    } else {
                      showPloMessage()
                    }
                  }}
                >
                  <CustomTextInput
                    ref={(ref) => { preFlopInputRef[index] = ref }}
                    style={styles.ButtonText}
                    pointerEvents={'none'}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                </CustomTouchableOpacity>
              ))}
            </View>
          </View>
          <View style={styles.SliderContainer}>
            <RangeSlider
              ref={preFlopSliderRef}
              horizontal={true}
              type={'value'}
              sliderMin={2}
              sliderMax={6}
              step={0.1}
              handleSize={20}
              barWidth={5}
              snapping={true}
              inActiveColor={colors.palette.blue}
              activeColor={colors.palette.darkGrey}
              onValueChange={(value) => setSliderValueRaise(value, preFlopList.current)}
              debounceDelay={0}
            />
          </View>
          <View style={styles.FooterContainer}>
            <CustomText style={styles.PreFlopText}> Bet </CustomText>

            <View style={styles.SliderButtonsContainer}>
              {betOptionsList.current.map((item, index) => (
                <CustomTouchableOpacity
                  ref={(ref) => {
                    betOptions[index] = ref
                  }}
                  key={`button-${index}`}
                  style={[
                    styles.ButtonContainer,
                    item.isSelected ? styles.BorderActiveColor : styles.BorderInActiveColor,
                  ]}
                  onPress={() => {
                    if (!(isPLO.current && betOptionsList.current.length - 1 === index)) {
                      setActiveButton(index, betOptionsList.current, 'betOptions')
                    } else {
                      showPloMessage()
                    }
                  }}
                >
                  <CustomTextInput
                    ref={(ref) => { betOptionsInputRef[index] = ref }}
                    style={styles.ButtonText}
                    pointerEvents={'none'}
                    editable={false}
                  />
                </CustomTouchableOpacity>
              ))}
            </View>
          </View>
          <View style={[styles.SliderContainer, styles.SliderContainerBottom]}>
            <RangeSlider
              ref={betOptionsSliderRef}
              horizontal={true}
              type={'value'}
              sliderMin={1}
              sliderMax={betOptionsConfig.length}
              step={1}
              inActiveColor={colors.palette.blue}
              activeColor={colors.palette.darkGrey}
              handleSize={20}
              barWidth={5}
              snapping={false}
              onValueChange={(value) =>
                setSliderValueBet(
                  betOptionsConfig[value - 1]['value'],
                  betOptionsConfig[value - 1]['label'],
                  betOptionsList.current,
                )
              }
              debounceDelay={0}
            />
          </View>
        </View>
      </View>
    </SwipeModal>
  )
})
