import React from 'react'
import { FlatList, TouchableWithoutFeedback, View } from 'react-native'
import { Picker } from '@react-native-picker/picker'

import { Device } from '@utils'
import { colors } from '@theme'

import { ReactNativeModal } from '../rn-modal/rn-modal'
import { SwipeModal } from '../swipe-modal/swipe-modal'
import { CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { CustomPickerProps } from './custom-picker.props'
import { styles } from './custom-picker.styles'

// Custom Picker for android
// Needed due to https://github.com/facebook/react-native/issues/31245 - this issue in RN 0.64 causing crash
// Can revert to RNPickerSelect which uses native picker once the above issue get resolved
// Status for above issue https://github.com/react-native-community/releases/issues/221

export const PickerText = ({ onPress, text, style = { pickerView: {}, pickerText: {} }, disabled = false }) => (
  <TouchableWithoutFeedback onPress={onPress} disabled={disabled}>
    <View style={[styles.PickerTextView, style.pickerView]}>
      <CustomText style={[styles.PickerText, style.pickerText]}>{text}</CustomText>
      <View style={styles.triangle} />
    </View>
  </TouchableWithoutFeedback>
)
const AndroidPicker = (props: CustomPickerProps) => {
  const { items, selectedValue, prompt, onValueChange, onBackdropPress, isVisible, pickerStyles, promptStyles, pickerItemsStyle, variableHeight } = props
  const renderPickerItem = ({ item, index }) => {
    const isSelected = selectedValue === item.value
    return (
      <CustomTouchableOpacity
        style={isSelected ? styles.SelectedItemContainerAndroid : styles.ItemContainerAndroid}
        onPress={() => onValueChange(item.value, index)}
      >
        <CustomText style={[isSelected ? styles.SelectedItemLabelAndroid : styles.ItemLabelAndroid, pickerItemsStyle]}>
          {item.label}
        </CustomText>
      </CustomTouchableOpacity>
    )
  }
  const keyExtractor = (item, index) => `PickerItem-${index}`
  return (
    <>
      <ReactNativeModal isVisible={isVisible} onBackdropPress={onBackdropPress} statusBarTranslucent={true} >
        <View
          style={[
            styles.ContainerAndroid,
            pickerStyles,
            variableHeight ? styles.HeightContainerAndroid : {}
          ]}>
          <CustomText style={[styles.PromptAndroid, promptStyles]}>{prompt}</CustomText>
          <FlatList data={items} renderItem={renderPickerItem} keyExtractor={keyExtractor}/>
        </View>
      </ReactNativeModal>
    </>
  )
}
const IOSPicker = (props: CustomPickerProps) => {
  const { items, done, prompt, onBackdropPress, isVisible, onPress, } = props
  const keyExtractor = (item, index) => `PickerItem-${index}`
  return (
    <>
      <SwipeModal
        backdropColor={colors.transparent}
        onBackdropPress={onBackdropPress}
        slideDirection={'bottom'}
        onModalHide={onBackdropPress}
        animationOffset={0}
        showHeader={false}
        isVisible={isVisible}
        modalStyle={styles.ModalStyle}
        containerStyle={styles.ModalContainer}
        tag={'CustomPicker'}
      >
        <View style={styles.IOSWrapper}>
          <CustomText style={styles.IOSPromptText}>
            {prompt}
          </CustomText>
          <CustomText style={styles.IOSDoneText} onPress={onPress}>
            {done}
          </CustomText>
        </View>
        <Picker {...props} style={styles.IosBackground}>
          {
            items.map((item, index) => {
              return <Picker.Item key={keyExtractor(item, index)} label={`${item.label}`} value={item.value} />
            })
          }
        </Picker>
      </SwipeModal>
    </>
  )
}

export const CustomPicker = (props: CustomPickerProps) => {
  if (Device.isAndroid) {
    return <AndroidPicker {...props}/>
  } else {
    return <IOSPicker {...props}/>
  }
}
