import React from 'react'
import { FlatList, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import { Device } from '@utils'
import { styles } from './custom-picker.styles'
import { CustomPickerProps } from './custom-picker.props'
import { ReactNativeModal } from '../rn-modal/rn-modal'

// Custom Picker for android
// Needed due to https://github.com/facebook/react-native/issues/31245 - this issue in RN 0.64 causing crash
// Can revert back to RNPickerSelect which uses native picker once the above issue get resolved
// Status for above issue https://github.com/react-native-community/releases/issues/221

const PickerText = ({ onPress, text, style = { pickerView: {}, pickerText: {} } }) => (
  <TouchableWithoutFeedback onPress={onPress}>
    <View
      style={[styles.PickerTextView, style.pickerView]}
    >
      <Text style={[styles.PickerText, style.pickerText]}>{text}</Text>
      <View style={styles.triangle} />
    </View>
  </TouchableWithoutFeedback>
)
const AndroidPicker = (props: CustomPickerProps) => {
  const { items, selectedValue, prompt, onValueChange, onBackdropPress, isVisible, showPickerText, text, onPress, pickerStyles } = props

  const renderPickerItem = ({ item, index }) => {
    const isSelected = selectedValue === item.value
    return (
      <TouchableOpacity
        style={isSelected ? styles.SelectedItemContainerAndroid : styles.ItemContainerAndroid}
        onPress={() => onValueChange(item.value, index)}
      >
        <Text style={isSelected ? styles.SelectedItemLabelAndroid : styles.ItemLabelAndroid}>
          {item.label}
        </Text>
      </TouchableOpacity>
    )
  }

  const keyExtractor = (item, index) => `PickerItem-${index}`

  return (
    <>
      {showPickerText && <PickerText text={text} onPress ={onPress} style={pickerStyles} />}
      <ReactNativeModal isVisible={isVisible} onBackdropPress={onBackdropPress}>
        <View style={styles.ContainerAndroid}>
          <Text style={styles.PromptAndroid}>{prompt}</Text>
          <FlatList data={items} renderItem={renderPickerItem} keyExtractor={keyExtractor}/>
        </View>
      </ReactNativeModal>
    </>
  )
}

const IOSPicker = (props: CustomPickerProps) => {
  const { items } = props

  const keyExtractor = (item, index) => `PickerItem-${index}`
  return (
    <Picker {...props}>
      {
        items.map((item, index) => {
          return <Picker.Item key={keyExtractor(item, index)} label={`${item.label}`} value={item.value} />
        })
      }
    </Picker>
  )
}

export const CustomPicker = (props: CustomPickerProps) => {
  if (Device.isAndroid) {
    return <AndroidPicker {...props}/>
  } else {
    return <IOSPicker {...props}/>
  }
}
