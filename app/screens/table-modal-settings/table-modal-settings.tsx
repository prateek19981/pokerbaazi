import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FlatList, Switch, Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { styles } from './table-modal-settings.styles'
import { getTableSettingsAsync, saveTableSettingsAsync, useStores } from '@models'
import { observer } from 'mobx-react-lite'

const ASYNC_STORAGE_TABLE_SETTINGS = 'TABLE_SETTINGS'
const data = [
  'Show Hand Strength',
  'Show Stack in BB',
  'Show Rounded Chip Stack',
  'Auto Table Switching',
  'Muck Hand',
  'Sounds',
  'Vibration',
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

export const TableModalSettings: React.FunctionComponent = observer(() => {
  const saveEnabled = useRef(false)
  const buttons: any = useMemo(() => data.reduce((a, v) => {
    a[v] = useState(false)
    return a
  }, {}), [])
  const store = useStores()
  const [preFlop, setPreFlop] = useState(3)

  const [postFlop, setPostFlop] = useState(50)

  const storeTableSettingsHandler = useCallback(async () => {
    const tableSettings: any = {}
    data.forEach(value => {
      tableSettings[value] = buttons[value][0]
    })
    tableSettings.preFlop = preFlop
    tableSettings.postFlop = postFlop
    await saveTableSettingsAsync(ASYNC_STORAGE_TABLE_SETTINGS, tableSettings)
  }, [buttons, preFlop, postFlop])

  useEffect(() => {
    (async () => {
      if (store.OpenGameTables.GameTableModal.showTableSettings) {
        saveEnabled.current = true
        const tableSettings = await getTableSettingsAsync(ASYNC_STORAGE_TABLE_SETTINGS)
        if (tableSettings) {
          data.forEach(value => {
            buttons[value] && buttons[value][1](tableSettings[value])
          })
          setPostFlop(tableSettings.postFlop)
          setPreFlop(tableSettings.preFlop)
        }
      } else {
        if (saveEnabled.current) {
          saveEnabled.current = false
          storeTableSettingsHandler()
        }
      }
    })()
  }, [store.OpenGameTables.GameTableModal.showTableSettings, buttons, storeTableSettingsHandler])

  const toggle = item => {
    buttons[item][1](!buttons[item][0])
  }

  const _renderListItem = ({ item }) => {
    return (
      <View style={styles.ItemContainer}>
        <Text style={styles.ItemText}>{item}</Text>
        <Switch value={buttons[item][0]} onValueChange={() => toggle(item)} />
      </View>
    )
  }
  return (
    <SwipeModal
      isVisible={store.OpenGameTables.GameTableModal.showTableSettings}
      onBackdropPress={() => {
        store.OpenGameTables.GameTableModal.setShowTableSettings(false)
      }}
      onModalHide={() => {
        store.OpenGameTables.GameTableModal.setShowTableSettings(false)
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
            data={data}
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
