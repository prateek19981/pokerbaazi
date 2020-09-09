import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FlatList, Switch, Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { styles } from './poker-modal-settings.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { Storage } from '@utils'

const initialListSwitchItems = [
  { title: 'Show Hand Strength', isSelected: false },
  { title: 'Show Stack in BB', isSelected: false },
  { title: 'Show Rounded Chip Stack', isSelected: false },
  { title: 'Auto Table Switching', isSelected: false },
  { title: 'Muck Hand', isSelected: false },
  { title: 'Sounds', isSelected: false },
  { title: 'Vibration', isSelected: false },
]

const initialPreFlops = [
  { label: '2BB', value: 2, isSelected: true },
  { label: '3BB', value: 2, isSelected: false },
  { label: '6BB', value: 2, isSelected: false },
]

const initialPostFlops = [
  { label: '20%', value: 20, isSelected: true },
  { label: '50%', value: 20, isSelected: false },
  { label: '75%', value: 20, isSelected: false },
]

const ASYNC_STORAGE_MODAL_SETTINGS = 'ASYNC_STORAGE_MODAL_SETTINGS'

export const PokerModalSettings: React.FunctionComponent = observer(() => {
  const saveEnabled = useRef(false)
  const store = useStores()
  const authDetails = store.AuthDetails

  const [listSwitchItems, setListSwitchItems] = useState(initialListSwitchItems)
  const [preFlop, setPreFlop] = useState(initialPreFlops)
  const [postFlop, setPostFlop] = useState(initialPostFlops)

  const toggle = (index, value) => {
    const copyListSwitchItems = [...listSwitchItems]
    copyListSwitchItems[index].isSelected = value
    setListSwitchItems(copyListSwitchItems)
  }

  const setActiveButton = (index, items, method) => {
    const copyItems = items.map((item) => { return { ...item, isSelected: false } })
    copyItems[index].isSelected = true
    method(copyItems)
  }

  const setSliderValue = (value, items, method) => {
    console.warn('value', value)
    const copyItems = items.map((item, index) => {
      if (item.isSelected) return { ...item, value }
      else return item
    })
    method(copyItems)
  }

  const getSliderValue = (items) => {
    const selectedItem = items.find((item) => item.isSelected === true)
    return selectedItem.value
  }

  const loadModalSettingsAsync = useCallback(async () => {
    try {
      const loadedModalSettingsData = await Storage.load(ASYNC_STORAGE_MODAL_SETTINGS, false)
      return loadedModalSettingsData || null
    } catch (e) {
      return null
    }
  }, [])

  useEffect(() => {
    loadModalSettingsAsync().then(data => {
      if (data) {
        setListSwitchItems(data.listSwitchItems)
        setPreFlop(data.preFlop)
        setPostFlop(data.postFlop)
      }
    })
  }, [loadModalSettingsAsync])

  const saveModalSettings = async () => {
    const modalSettings = { listSwitchItems, preFlop, postFlop }
    await Storage.save(ASYNC_STORAGE_MODAL_SETTINGS, modalSettings, false)
  }

  const _renderListItem = ({ item, index }) => {
    return (
      <View style={styles.ItemContainer}>
        <Text style={styles.ItemText}>{item.title}</Text>
        <Switch
          value={item.isSelected}
          style={styles.SwitchStyle}
          onValueChange={(value) => toggle(index, value)}
        />
      </View>
    )
  }
  return (
    <SwipeModal
      isVisible={!!store.PokerModals.showTableSettings}
      onBackdropPress={async () => {
        saveModalSettings()
        store.PokerModals.setShowTableSettings(false)
      }}
      onModalHide={async () => {
        saveModalSettings()
        store.PokerModals.setShowTableSettings(false)
      }}
      showHeader={false}
      containerStyle={styles.Modal}
    >
      <View style={styles.Container}>
        <View style={styles.HeaderContainer}>
          <View style={styles.Nodge} />
          <Text style={styles.HeaderText}>Table Settings</Text>
        </View>
        <View style={styles.ContentContainer}>
          <FlatList
            scrollEnabled={false}
            data={listSwitchItems}
            renderItem={_renderListItem}
            keyExtractor={(item, index) => index.toString()}
          />

          <Text style={styles.SepratorText}>Customised Raise Actions</Text>
        </View>

        <View style={styles.FooterContainer}>
          <Text style={styles.PreFlopText}> Preflop </Text>

          <View style={styles.SliderButtonsContainer}>
            {preFlop.map((item, index) => (
              <TouchableOpacity
                activeOpacity={0.6}
                key={`button-${index}`}
                style={[
                  styles.ButtonContainer,
                  item.isSelected ? styles.BorderActiveColor : styles.BorderInActiveColor,
                ]}
                onPress={() => setActiveButton(index, preFlop, setPreFlop)}
              >
                <Text style={styles.ButtonText}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.SliderContainer}>
          <RangeSlider
            horizontal={true}
            type={'value'}
            // sliderMin={2} // problem with change slider value
            sliderMax={6}
            step={0.2}
            handleSize={20}
            barWidth={10}
            snapping={true}
            inActiveColor={colors.palette.blue}
            activeColor={colors.palette.darkGrey}
            value={getSliderValue(preFlop)}
            onValueChange={(value) => setSliderValue(value, preFlop, setPreFlop)}
            debounceDelay={700}
          />
        </View>
        <View style={styles.FooterContainer}>
          <Text style={styles.PreFlopText}> Postflop </Text>

          <View style={styles.SliderButtonsContainer}>
            {postFlop.map((item, index) => (
              <TouchableOpacity
                activeOpacity={0.6}
                key={`button-${index}`}
                style={[
                  styles.ButtonContainer,
                  item.isSelected ? styles.BorderActiveColor : styles.BorderInActiveColor,
                ]}
                onPress={() => setActiveButton(index, postFlop, setPostFlop)}
              >
                <Text style={styles.ButtonText}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={[styles.SliderContainer, styles.SliderContainerBottom]}>
          <RangeSlider
            horizontal={true}
            type={'value'}
            // sliderMin={20} // problem with change slider value
            sliderMax={100}
            value={getSliderValue(postFlop)}
            step={5}
            inActiveColor={colors.palette.blue}
            activeColor={colors.palette.darkGrey}
            handleSize={20}
            barWidth={10}
            snapping={true}
            onValueChange={(value) => setSliderValue(value, postFlop, setPostFlop)}
            debounceDelay={700}
          />
        </View>
      </View>
    </SwipeModal>
  )
})
