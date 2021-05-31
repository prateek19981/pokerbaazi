import React from 'react'
import RNPickerSelect, { PickerSelectProps } from 'react-native-picker-select'

export interface CustomPickerSelectProps extends PickerSelectProps {}

export const CustomPickerSelect = (props: CustomPickerSelectProps) => {

  return (<RNPickerSelect
    {...props}
  />)
}
