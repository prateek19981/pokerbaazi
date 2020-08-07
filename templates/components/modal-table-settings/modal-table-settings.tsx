import React, { useMemo, memo, useState, useRef, useCallback } from "react";
import { TouchableOpacity, FlatList, Switch, View, Text, Image, Animated } from "react-native";

import { colors } from "../../../app/theme";
import { RangeSlider } from "../../../app/components/range-slider/range-slider";
import { debounce } from "lodash";
import Modal from "react-native-modal";
import { modalTableSettingsStyles as styles } from "./modal-table-settings.styles";

interface ModalTableSettingsProps {
  onClose?: () => void;
  visible: boolean
  toggleModal: () => void
}

const sliderThumb = require("../../assets/thumb-slilder-gameplay.png");
const imageUri = Image.resolveAssetSource(sliderThumb);
export const ModalTableSettings: React.FunctionComponent<ModalTableSettingsProps> = memo(({ onClose, toggleModal, visible }) => {
  const sliderRefs = useRef({
    preFlopSlider: null,
    postFlopSlider: null
  }).current;
  const setPostFlopSliderValue = (high: number, low: number) => {
    console.log("postflop: ", low);
  };
  const postFlopSliderValueHandler = useCallback(
    debounce((high: any, low: any) => setPostFlopSliderValue(high, low), 200),
    []
  );
  const setPreFlopSliderValue = (high: number, low: number) => {
    console.log("preflop: ", low);
  };
  const preFlopSliderValueHandler = useCallback(
    debounce((high: any, low: any) => setPreFlopSliderValue(high, low), 200),
    []
  );
  const data = ["Show Hand Strength", "Show Stack in BB", "Show Rounded Chip Stack", "Auto Table Switching", "Muck Hand", "Sounds", "Vibration"];
  const buttons = data.map(() => ({
    value: useState(false)
  }));
  const toggle = (id) => {
    buttons[id].value[1](!buttons[id].value[0]);
  };

  const _renderListItem = ({ item, index }) => {
    // console.log(data.indexOf(item))
    // console.log(index)
    return (
      <View style={styles.ItemContainer}>
        <Text style={styles.ItemText}>{item}</Text>
        <Switch value={buttons[index].value[0]} onChange={() => toggle(index)}/>
      </View>
    );
  };

  const preflops = [
    { label: "2BB", value: 2 },
    { label: "3BB", value: 3 },
    { label: "6BB", value: 6 }
  ];
  const [preflop, setPreflop] = useState(3);

  const postflops = [
    { label: "2BB", value: 2 },
    { label: "3BB", value: 3 },
    { label: "6BB", value: 6 }
  ];
  const [postflop, setPostflop] = useState(3);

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
        toggleModal();
      }}
      onBackdropPress={() => {
        toggleModal();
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
              preflops.map((item, key) => (
                <View key={key}
                  style={[styles.ButtonContainer, { borderColor: item.value === preflop ? colors.palette.blue : colors.palette.grey }]}>
                  <TouchableOpacity onPress={() => item.value !== preflop && setPreflop(item.value)}>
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
              postflops.map((item, key) => (
                <View key={key}
                  style={[styles.ButtonContainer, { borderColor: item.value === postflop ? colors.palette.blue : colors.palette.grey }]}>
                  <TouchableOpacity onPress={() => item.value !== postflop && setPostflop(item.value)}>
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
  );
});
