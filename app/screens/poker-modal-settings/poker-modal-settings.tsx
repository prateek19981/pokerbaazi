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
  { label: '3BB', value: 3, isSelected: false },
  { label: '6BB', value: 6, isSelected: false },
]

const initialPostFlops = [
  { label: '20%', value: 20, isSelected: true },
  { label: '50%', value: 50, isSelected: false },
  { label: '75%', value: 75, isSelected: false },
]

export const PokerModalSettings: React.FunctionComponent = observer(() => {
  const saveEnabled = useRef(false)
  const store = useStores()
  const authDetails = store.AuthDetails

  // const [listSwitchItems, setListSwitchItems] = useState(initialListSwitchItems)
  const listSwitchItems = useRef<Array<any>>(initialListSwitchItems)

  const [preFlop, setPreFlop] = useState(initialPreFlops)
  const [postFlop, setPostFlop] = useState(initialPostFlops)

  const settingsRef = useRef(null)
  const flatListRef = useRef<FlatList>(null)
  // const switchRef = initialListSwitchItems.map(ele => useRef<Switch>(null))
  const switchRefs = useRef<Array<Switch>>([]).current

  const toggle = (index, value) => {
    // const copyListSwitchItems = [...listSwitchItems.current]
    // copyListSwitchItems[index].isSelected = value
    // setListSwitchItems(copyListSwitchItems)
    // console.log('listSwitchItems.current', JSON.stringify(listSwitchItems.current))
    // console.log('copyListSwitchItems', JSON.stringify(copyListSwitchItems))
    // console.log('copyListSwitchItems', JSON.stringify(flatListRef.current))
    // listSwitchItems.current = copyListSwitchItems
    // console.log('', switchRefs[index]._nativeSwitchRef, index)
    // switchRefs[index]._nativeSwitchRef.setNativeProps({ value })
    // flatListRef.current.setNativeProps([{ data: copyListSwitchItems }])
  }

  const setActiveButton = (index, items, method) => {
    const copyItems = items.map(item => {
      return { ...item, isSelected: false }
    })
    copyItems[index].isSelected = true
    method(copyItems)
  }

  const setSliderValue = (value, method) => {
    method(state => {
      const updatedItems = state.map((item, index) => {
        if (item.isSelected) return { ...item, value }
        else return item
      })
      return updatedItems
    })
  }

  const getSliderValue = items => {
    const selectedItem = items.find(item => item.isSelected === true)
    return selectedItem.value
  }

  useEffect(() => {
    if (store.PokerModals.showTableSettings) {
      settingsRef.current.show()
    } else settingsRef.current.hide()
  }, [store.PokerModals.showTableSettings])

  useEffect(() => {
    console.log('useEffect')
    store.PokerModals.getPokerTableSettings.loadTableSettings().then(data => {
      if (data) {
        // setListSwitchItems(data.listSwitchItems)
        console.log('', JSON.stringify(listSwitchItems.current))
        listSwitchItems.current = data.listSwitchItems
        data.listSwitchItems.forEach((ele, index) => {
          console.log('', ele.isSelected)
          // switchRef[index].current.setNativeProps({ value: ele.isSelected })
        })
        // flatListRef.current.setNativeProps({ data: listSwitchItems.current })
        setPreFlop(data.preFlop)
        setPostFlop(data.postFlop)
      }
    })
  }, [store.PokerModals.getPokerTableSettings])

  const saveModalSettings = async () => {
    const tableSettings = { listSwitchItems: listSwitchItems.current, preFlop, postFlop }
    await store.PokerModals.getPokerTableSettings.saveTableSettings(tableSettings)
  }

  const _renderListItem = ({ item, index }) => {
    return (
      <View style={styles.ItemContainer}>
        <Text style={styles.ItemText}>{item.title}</Text>
        <Switch ref={ref => { switchRefs[index] = ref }} style={styles.SwitchStyle} onValueChange={value => toggle(index, value)} />
      </View>
    )
  }
  return (
    <SwipeModal
      ref={settingsRef}
      // isVisible={!!store.PokerModals.showTableSettings}
      onBackdropPress={async () => {
        await saveModalSettings()
        store.PokerModals.setShowTableSettings(false)
      }}
      onModalHide={async () => {
        await saveModalSettings()
        store.PokerModals.setShowTableSettings(false)
      }}
      showHeader={false}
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
            ref={flatListRef}
            scrollEnabled={false}
            data={listSwitchItems.current}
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
                <Text style={styles.ButtonText}>{`${item.value}BB`}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.SliderContainer}>
          <RangeSlider
            horizontal={true}
            type={'value'}
            sliderMin={2}
            sliderMax={6}
            step={0.2}
            handleSize={20}
            barWidth={10}
            snapping={true}
            inActiveColor={colors.palette.blue}
            activeColor={colors.palette.darkGrey}
            // value={getSliderValue(preFlop)}
            onValueChange={value => setSliderValue(value, setPreFlop)}
            debounceDelay={16}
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
                <Text style={styles.ButtonText}>{`${item.value}%`}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={[styles.SliderContainer, styles.SliderContainerBottom]}>
          <RangeSlider
            horizontal={true}
            type={'value'}
            sliderMin={20}
            sliderMax={100}
            value={getSliderValue(postFlop)}
            step={5}
            inActiveColor={colors.palette.blue}
            activeColor={colors.palette.darkGrey}
            handleSize={20}
            barWidth={10}
            snapping={true}
            onValueChange={value => setSliderValue(value, setPostFlop)}
            debounceDelay={16}
          />
        </View>
      </View>
    </SwipeModal>
  )
})
