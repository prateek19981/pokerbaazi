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

const preFlops = [
  { label: '2BB', value: 2.2 },
  { label: '3BB', value: 3 },
  { label: '6BB', value: 4 },
]

const postFlops = [
  { label: '20%', value: 30 },
  { label: '50%', value: 50 },
  { label: '75%', value: 75 },
]

export const PokerModalSettings: React.FunctionComponent = observer(() => {
  const saveEnabled = useRef(false)
  const store = useStores()
  const authDetails = store.AuthDetails
  const [listSwitchItems, setListSwitchItems] = useState(initialListSwitchItems)
  const [preFlop, setPreFlop] = useState(3)

  const [postFlop, setPostFlop] = useState(50)

  const toggle = (index, value) => {
    const copyListSwitchItems = [...listSwitchItems]
    copyListSwitchItems[index].isSelected = value
    setListSwitchItems(copyListSwitchItems)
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
            {preFlops.map((item, key) => (
              <TouchableOpacity
                activeOpacity={0.6}
                key={key}
                style={[
                  styles.ButtonContainer,
                  item.value === preFlop ? styles.BorderActiveColor : styles.BorderInActiveColor,
                ]}
                onPress={() => item.value !== preFlop && setPreFlop(item.value)}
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
            sliderMin={2}
            sliderMax={6}
            step={0.2}
            handleSize={20}
            barWidth={10}
            snapping={true}
            inActiveColor={colors.palette.blue}
            activeColor={colors.palette.darkGrey}
            value={preFlop}
            onValueChange={setPreFlop}
            debounceDelay={50}
          />
        </View>
        <View style={styles.FooterContainer}>
          <Text style={styles.PreFlopText}> Postflop </Text>

          <View style={styles.SliderButtonsContainer}>
            {postFlops.map((item, key) => (
              <TouchableOpacity
                activeOpacity={0.6}
                key={key}
                style={[
                  styles.ButtonContainer,
                  item.value === postFlop ? styles.BorderActiveColor : styles.BorderInActiveColor,
                ]}
                onPress={() => {
                  item.value !== postFlop && setPostFlop(item.value)
                }}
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
            sliderMin={20}
            sliderMax={100}
            value={postFlop}
            step={5}
            inActiveColor={colors.palette.blue}
            activeColor={colors.palette.darkGrey}
            handleSize={20}
            barWidth={10}
            snapping={true}
            onValueChange={setPostFlop}
            debounceDelay={50}
          />
        </View>
      </View>
    </SwipeModal>
  )
})
