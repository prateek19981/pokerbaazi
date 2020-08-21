import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, Switch, Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { RangeSlider } from '@components'
import { debounce } from 'lodash'
import Modal from 'react-native-modal'
import { styles } from './table-modal-settings.styles'
import { ModalTableSettingsProps } from './table-modal-settings.props'
import { getTableSettingsAsync, saveTableSettingsAsync } from '@models'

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

export const TableModalSettings: React.FunctionComponent<ModalTableSettingsProps> = memo(props => {
  const { toggleModal, visible } = props
  // eslint-disable-next-line no-unused-expressions
  useRef({
    preFlopSlider: null,
    postFlopSlider: null,
  }).current
  const setPostFlopSliderValue = () => {}
  useCallback(
    debounce(() => setPostFlopSliderValue(), 200),
    [],
  )
  const setPreFlopSliderValue = () => {}
  useCallback(
    debounce(() => setPreFlopSliderValue(), 200),
    [],
  )

  const buttons: any = {}
  data.forEach(value => {
    buttons[value] = useState(false)
  })

  const [preFlop, setPreFlop] = useState(6)

  const [postFlop, setPostFlop] = useState(100)

  useEffect(() => {
    ;(async () => {
      const tableSettings = await getTableSettingsAsync(ASYNC_STORAGE_TABLE_SETTINGS)
      if (tableSettings) {
        data.forEach(value => {
          buttons[value] && buttons[value][1](tableSettings[value])
        })
        setPostFlop(tableSettings.preFlop)
        setPreFlop(tableSettings.postFlop)
      }
    })()
  }, [])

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

  const storeTableSettingsHandler = async () => {
    const tableSettings: any = {}
    data.forEach(value => {
      tableSettings[value] = buttons[value][0]
    })
    tableSettings.preFlop = preFlop
    tableSettings.postFlop = postFlop
    await saveTableSettingsAsync(ASYNC_STORAGE_TABLE_SETTINGS, tableSettings)
  }

  return (
    <Modal
      backdropColor={colors.palette.black6}
      useNativeDriver={false}
      isVisible={visible}
      backdropOpacity={1}
      backdropTransitionOutTiming={0}
      swipeDirection={['down']}
      scrollOffset={10}
      propagateSwipe={true}
      hideModalContentWhileAnimating={true}
      onModalHide={storeTableSettingsHandler}
      onSwipeComplete={() => {
        toggleModal()
      }}
      onBackdropPress={() => {
        toggleModal()
      }}
      style={styles.Modal}
    >
      <View style={styles.Container}>
        <View style={styles.HeaderContainer}>
          <View style={styles.Nodge} />
          <Text style={styles.HeaderText}>Table Settings</Text>
        </View>
        <View style={styles.ContentContainer}>
          <FlatList data={data} renderItem={_renderListItem} keyExtractor={(item, index) => index.toString()} />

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
            value={preFlop}
            onValueChange={value => {
              setPreFlop(value)
            }}
          />
        </View>
        <View style={styles.FooterContainer}>
          <Text style={styles.PreFlopText}> postflop </Text>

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
                  console.log(item.value)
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
            handleSize={20}
            barWidth={10}
            snapping={true}
            onValueChange={value => {
              setPostFlop(value)
            }}
          />
        </View>
      </View>
    </Modal>
  )
})
