import React, { memo, useState, useRef, useCallback } from 'react'
import { TouchableOpacity, FlatList, Switch, View, Text } from 'react-native'

import { colors } from '../../../app/theme'
import { RangeSlider } from '../../../app/components/range-slider/range-slider'
import { debounce } from 'lodash'
import Modal from 'react-native-modal'
import { styles } from './table-modal-settings.styles'

interface ModalTableSettingsProps {
  onClose?: () => void;
  visible: boolean
  toggleModal: () => void
}

export const TableModalSettings: React.FunctionComponent<ModalTableSettingsProps> = memo(({ onClose, toggleModal, visible }) => {
  const sliderRefs = useRef({
    preFlopSlider: null,
    postFlopSlider: null
  }).current
  const setPostFlopSliderValue = (high: number, low: number) => {
  }
  const postFlopSliderValueHandler = useCallback(
    debounce((high: any, low: any) => setPostFlopSliderValue(high, low), 200),
    []
  )
  const setPreFlopSliderValue = (high: number, low: number) => {
  }
  const preFlopSliderValueHandler = useCallback(
    debounce((high: any, low: any) => setPreFlopSliderValue(high, low), 200),
    []
  )
  const data = ["Show Hand Strength", "Show Stack in BB", "Show Rounded Chip Stack", "Auto Table Switching", "Muck Hand", "Sounds", "Vibration"]
  const buttons = data.map(() => ({
    value: useState(false)
  }))
  const toggle = (id) => {
    buttons[id].value[1](!buttons[id].value[0])
  }

  const _renderListItem = ({ item, index }) => {
    return (
      <View style={styles.ItemContainer}>
        <Text style={styles.ItemText}>{item}</Text>
        <Switch value={buttons[index].value[0]} onValueChange={() => toggle(index)}/>
      </View>
    )
  }

  const preFlops = [
    { label: "2BB", value: 2 },
    { label: "3BB", value: 3 },
    { label: "6BB", value: 6 },
  ]

  const [preFlop, setPreFlop] = useState(3)

  const postFlops = [
    { label: "2BB", value: 2 },
    { label: "3BB", value: 3 },
    { label: "6BB", value: 6 }
  ]
  const [postFlop, setPostFlop] = useState(3)

  return (
    <Modal
      backdropColor={"#00000099"}
      useNativeDriver={false}
      isVisible={visible}
      backdropOpacity={1}
      backdropTransitionOutTiming={0}
      swipeDirection={["down"]}
      // swipeThreshold={100}
      scrollOffset={10}
      propagateSwipe={true}
      hideModalContentWhileAnimating={true}
      onSwipeComplete={() => {
        toggleModal()
      }}
      onBackdropPress={() => {
        toggleModal()
      }}
      style={styles.Modal}
    >
      <View style={styles.Wrapper}>
        <View style={styles.HeaderContainer}>
          <View style={styles.Nodge}/>
          <Text style={styles.HeaderText}>Table Settings</Text>
        </View>
        <View style={styles.ContentContainer}>

          <FlatList
            data={data}
            renderItem={_renderListItem}
            keyExtractor={(item, index) => index.toString()}
          />

          <Text style={styles.SepratorText}>Customised Raise Actions</Text>

        </View>

        <View style={styles.FooterContainer}>
          <Text style={styles.PreFlopText}> Preflop </Text>

          <View style={styles.SliderButtonsContainer}>
            {
              preFlops.map((item, key) => (
                <View key={key}
                  style={[styles.ButtonContainer, { borderColor: item.value === preFlop ? colors.palette.blue : colors.palette.grey }]}>
                  <TouchableOpacity onPress={() => item.value !== preFlop && setPreFlop(item.value)}>
                    <Text style={styles.ButtonText}>{item.label}</Text>
                  </TouchableOpacity>
                </View>
              ))
            }

          </View>

        </View>
        <View style={styles.SliderContainer}>
          {/* <RangeSlider
          ref={ref => (sliderRefs.preFlopSlider = ref)}
          // style={{ height: 60, width: '90%', alignSelf: 'center' }}
          lineWidth={6}
          min={2}
          max={10}
          initialLowValue={2}
          initialHighValue={10}
          step={2}
          selectionColor={'#EF9F42'}
          blankColor={'#272727'}
          // image={true}
          // imagePath={imageUri.uri}
          onValueChanged={(low: any, high: any, fromUser: any) => {
            preFlopSliderValueHandler(high, low)
          }}
        /> */}
          <RangeSlider
            horizontal={true}
            type={"value"}
            sliderMin={0}
            sliderMax={5}
            step={1}
            handleSize={20}
            barWidth={10}
            snapping={true}
          />
        </View>
        <View style={styles.FooterContainer}>
          <Text style={styles.PreFlopText}> Postflop </Text>

          <View style={styles.SliderButtonsContainer}>
            {
              postFlops.map((item, key) => (
                <View key={key}
                  style={[styles.ButtonContainer, { borderColor: item.value === postFlop ? colors.palette.blue : colors.palette.grey }]}>
                  <TouchableOpacity onPress={() => item.value !== postFlop && setPostFlop(item.value)}>
                    <Text style={styles.ButtonText}>{item.label}</Text>
                  </TouchableOpacity>
                </View>
              ))
            }

          </View>

        </View>
        <View style={[styles.SliderContainer, { marginBottom: 10 }]}>
          {/* <RangeSlider
          ref={ref => (sliderRefs.postFlopSlider = ref)}
          // style={{ height: 60, width: '90%', alignSelf: 'center' }}
          lineWidth={6}
          min={2}
          max={10}
          initialLowValue={2}
          initialHighValue={10}
          step={2}
          selectionColor={'#EF9F42'}
          blankColor={'#272727'}
          // image={true}
          // imagePath={imageUri.uri}
          onValueChanged={(low: any, high: any, fromUser: any) => {
            postFlopSliderValueHandler(high, low)
          }}
        /> */}
          <RangeSlider
            horizontal={true}
            type={"value"}
            sliderMin={0}
            sliderMax={5}
            step={1}
            handleSize={20}
            barWidth={10}
            snapping={true}
          />
        </View>
      </View>
    </Modal>
  )
})
