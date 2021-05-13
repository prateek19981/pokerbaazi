import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { useStores } from '@models'
import { initialListSwitchItems, initialPreFlops, initialBetOptions } from '../../models/poker-tables/poker-table-main'
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { styles } from './poker-modal-settings.styles'
import { RangeSlider, SwipeModal, Switch } from '@components'
import { CashGameLobbyType } from '../../models/constants'
import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { translate } from '../../i18n'
import { Sentry } from '@services'

interface PokerModalSettingsRef {
  show: () => void
  hide: () => void
}

const ITEM_HEIGHT = 44

const betOptionsConfig = [
  { label: '1/5Pot', value: 20 },
  { label: '1/4Pot', value: 25 },
  { label: '1/3Pot', value: 33.33 },
  { label: '2/5Pot', value: 40 },
  { label: '1/2Pot', value: 50 },
  { label: '3/5Pot', value: 60 },
  { label: '2/3Pot', value: 66.67 },
  { label: '3/4Pot', value: 75 },
  { label: '4/5Pot', value: 80 },
  { label: 'Pot', value: 100 },
  { label: '1.5Pot', value: 150 },
  { label: '2Pot', value: 200 },
]

interface PokerModalSettingsProps {
  componentsRef: SharedComponentsRef
}

export const PokerModalSettings = forwardRef((props: PokerModalSettingsProps, ref) => {
  const store = useStores()
  const { addSnackbar } = store.ToasterStore
  const tableSettingsRef = useRef(null)
  const settingOptions = useRef<Array<{title: string, isSelected: boolean}>>(initialListSwitchItems).current

  const preFlopList = useRef(initialPreFlops)
  const preFlop = useRef<Array<TouchableOpacity>>([]).current
  const preFlopSliderRef = useRef(null)
  const preFlopInputRef = useRef<Array<TextInput>>([]).current

  const betOptionsList = useRef(initialBetOptions)
  const betOptions = useRef<Array<TouchableOpacity>>([]).current
  const betOptionsSliderRef = useRef(null)
  const betOptionsInputRef = useRef<Array<TextInput>>([]).current

  const settingsRef = useRef(null)
  const switchRefs = useRef<Array<any>>([]).current
  const isPLO = useRef(false)

  const setValue = (index: number, value: boolean) => {
    settingOptions[index].isSelected = value
    switchRefs[index].setValue(value)
  }

  const setActiveButton = (index, items, identifier) => {
    const copyItems = items.map(item => {
      return { ...item, isSelected: false }
    })
    copyItems[index].isSelected = true

    copyItems.forEach((item, idx) => {
      const borderColor = item.isSelected ? colors.palette.blue : colors.palette.grey
      identifier === 'preFlop'
        ? preFlop[idx].setNativeProps({ style: { borderColor } })
        : betOptions[idx].setNativeProps({ style: { borderColor } })
    })
    if (identifier === 'preFlop') {
      preFlopSliderRef.current.setValue(copyItems[index].value)
      preFlopList.current = copyItems
    } else {
      const betOptionIndex = betOptionsConfig.findIndex(function(items, i) {
        return Number(items.value) === Number(copyItems[index].value)
      })
      betOptionsSliderRef.current.setValue(betOptionIndex + 1)
      betOptionsList.current = copyItems
    }
  }

  // FIXME: Do not use loop everytime we update value.
  const setSliderValueRaise = (value, items) => {
    preFlopList.current = items.map((item, index) => {
      if (item.isSelected) {
        preFlopInputRef[index].setNativeProps({ text: `${value}X` })
        return { ...item, value }
      } else return item
    })
  }

  const setSliderValueBet = (value, label, items) => {
    betOptionsList.current = items.map((item, index) => {
      if (item.isSelected) {
        betOptionsInputRef[index].setNativeProps({ text: `${label}` })
        return { ...item, value, label }
      } else return item
    })
  }

  const getSliderValue = (items) => {
    const selectedItem = items.find(item => item.isSelected === true)
    return selectedItem.value
  }

  const handleTableSetting = useRef(() => {
    tableSettingsRef.current = store.PokerTables.pokerTableSettings.currentSettings

    isPLO.current = [CashGameLobbyType['5 PLO'], CashGameLobbyType['PLO']].includes(store.PokerTables.activeTable.gameId)

    if (tableSettingsRef.current) {
      if (tableSettingsRef.current.settingOptions) {
        tableSettingsRef.current.settingOptions.forEach((ele, index) => {
          settingOptions[index] = ele
          switchRefs[index].setValue(ele.isSelected, false)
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
          preFlop[index].setNativeProps({
            style: { borderColor: colors.palette.blue },
            pointerEvents: 'auto'
          })
        else preFlop[index].setNativeProps({
          style: { borderColor: colors.palette.grey },
          pointerEvents: 'auto'
        })

        let value = `${item.value}X`
        if (isPLO.current && isLastItemIndex) {
          value = 'Pot'
          preFlop[lastItemIndex].setNativeProps({
            // pointerEvents: 'none'
          })
        }
        preFlopInputRef[index].setNativeProps({ text: value })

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
          const betOptionIndex = betOptionsConfig.findIndex(function(items, i) {
            return Number(items.value) === Number(item.value)
          })
          betOptionsSliderRef.current.setValue(betOptionIndex + 1)
        }

        if (item.isSelected)
          betOptions[index].setNativeProps({
            style: { borderColor: colors.palette.blue },
            pointerEvents: 'auto'
          })
        else betOptions[index].setNativeProps({
          style: { borderColor: colors.palette.grey },
          pointerEvents: 'auto'
        })

        let value = `${item.label}`
        if (isPLO.current && isLastItemIndex) {
          value = 'Pot'
          betOptions[lastItemIndex].setNativeProps({
            // pointerEvents: 'none'
          })
        }
        betOptionsInputRef[index].setNativeProps({ text: `${value}` })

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
      <TouchableOpacity
        style={styles.ItemContainer}
        activeOpacity={1}
        disabled={item.isDisabled}
        onPress={() => setValue(index, !settingOptions[index].isSelected) }
      >
        <Text style={[styles.ItemText, item.isDisabled && { color: colors.palette.white86 }]}>{item.title}</Text>
        <Switch
          disabled={true}
          ref={ref => { switchRefs[index] = ref }}
          style={styles.SwitchStyle}
        />
      </TouchableOpacity>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const onModalHide = useRef(async () => {
    await saveModalSettings()
    if (!settingsRef?.current) {
      Sentry.log(`Screen: poker-modal-settings, method: onModalHide, ref: settingsRef, refValue: ${settingsRef}`)
    }
    settingsRef.current && settingsRef.current.hide()
  }).current

  const show = () => {
    if (!settingsRef?.current) {
      Sentry.log(`Screen: poker-modal-settings, method: show, ref: settingsRef, refValue: ${settingsRef}`)
    }
    settingsRef.current && settingsRef.current.show()
  }

  const hide = () => {
    if (!settingsRef?.current) {
      Sentry.log(`Screen: poker-modal-settings, method: hide, ref: settingsRef, refValue: ${settingsRef}`)
    }
    settingsRef.current && settingsRef.current.hide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  const showPloMessage = useRef(() => {
    addSnackbar(translate(`tableErrorMessages.ploGameMessage`), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
  }).current

  // console.log('PokerModalSettings Render')

  return (
    <SwipeModal
      ref={settingsRef}
      onBackdropPress={onModalHide}
      onModalHide={onModalHide}
      showHeader={false}
      onModalOpening={handleTableSetting}
      animationOffset={-300}
      containerStyle={styles.Modal}
    >
      <View style={styles.Container}>
        <View style={styles.HeaderContainer}>
          <View style={styles.Nodge} />
          <Text style={styles.HeaderText}>Table Settings</Text>
        </View>
        <View style={styles.ContentContainer}>
          <FlatList
            keyExtractor={(item, index) => index.toString()}
            data={settingOptions}
            scrollEnabled={false}
            renderItem={renderListItem}
            getItemLayout={getItemLayout}
          />

          <Text style={styles.SepratorText}>Customised Raise Actions</Text>
        </View>

        <View style={styles.FooterContainer}>
          <Text style={styles.PreFlopText}> Raise </Text>

          <View style={styles.SliderButtonsContainer}>
            {preFlopList.current.map((item, index) => (
              <TouchableOpacity
                ref={ref => {
                  preFlop[index] = ref
                }}
                disabled={(isPLO.current && preFlopList.current.length - 1 === index)}
                activeOpacity={0.6}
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
                <TextInput
                  ref={ref => {
                    preFlopInputRef[index] = ref
                  }}
                  style={styles.ButtonText}
                  pointerEvents={'none'}
                  editable={false}
                  underlineColorAndroid={null}
                />
              </TouchableOpacity>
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
            onValueChange={value => setSliderValueRaise(value, preFlopList.current)}
            debounceDelay={0}
          />
        </View>
        <View style={styles.FooterContainer}>
          <Text style={styles.PreFlopText}> Bet </Text>

          <View style={styles.SliderButtonsContainer}>
            {betOptionsList.current.map((item, index) => (
              <TouchableOpacity
                ref={ref => {
                  betOptions[index] = ref
                }}
                activeOpacity={0.6}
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
                <TextInput
                  ref={ref => {
                    betOptionsInputRef[index] = ref
                  }}
                  style={styles.ButtonText}
                  pointerEvents={'none'}
                  editable={false}
                />
              </TouchableOpacity>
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
            onValueChange={value => setSliderValueBet(betOptionsConfig[value - 1]['value'], betOptionsConfig[value - 1]['label'], betOptionsList.current)}
            debounceDelay={0}
          />
        </View>
      </View>
    </SwipeModal>
  )
})
