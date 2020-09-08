import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FlatList, Switch, Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { styles } from './poker-modal-settings.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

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

  const setActivePreFlopButton = (index) => {
    const copyPreFlop = preFlop.map((item) => { return { ...item, isSelected: false } })
    copyPreFlop[index].isSelected = true
    setPreFlop(copyPreFlop)
  }

  const setPreFlopValue = (value) => {
    const copyPreFlop = preFlop.map((item, index) => {
      if (item.isSelected) return { ...item, value }
      else return item
    })
    setPreFlop(copyPreFlop)
  }

  const getPreFlopValue = () => {
    const selectedItem = preFlop.find((item) => item.isSelected === true)
    return selectedItem.value
  }

  const setActivePostFlopButton = (index) => {
    const copyPostFlop = postFlop.map((item) => { return { ...item, isSelected: false } })
    copyPostFlop[index].isSelected = true
    setPostFlop(copyPostFlop)
  }

  const setPostFlopValue = (value) => {
    const copyPostFlop = postFlop.map((item, index) => {
      if (item.isSelected) return { ...item, value }
      else return item
    })
    setPostFlop(copyPostFlop)
  }

  const getPostFlopValue = () => {
    const selectedItem = postFlop.find((item) => item.isSelected === true)
    return selectedItem.value
  }

  const _renderListItem = ({ item, index }) => {
    return (
      <View style={styles.ItemContainer}>
        <Text style={styles.ItemText}>{item.title}</Text>
        <Switch
          value={item.isSelected}
          onValueChange={(value) => toggle(index, value)}
        />
      </View>
    )
  }
  return (
    <SwipeModal
      isVisible={!!store.PokerModals.showTableSettings}
      onBackdropPress={() => {
        store.PokerModals.setShowTableSettings(false)
      }}
      onModalHide={() => {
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
                onPress={() => setActivePreFlopButton(index)}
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
            value={getPreFlopValue()}
            onValueChange={setPreFlopValue}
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
                onPress={() => setActivePostFlopButton(index)}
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
            value={getPostFlopValue()}
            step={5}
            inActiveColor={colors.palette.blue}
            activeColor={colors.palette.darkGrey}
            handleSize={20}
            barWidth={10}
            snapping={true}
            onValueChange={setPostFlopValue}
            debounceDelay={700}
          />
        </View>
      </View>
    </SwipeModal>
  )
})
