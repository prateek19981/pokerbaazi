import React from 'react'
import RNPickerSelect from 'react-native-picker-select'
import { CustomPickerSelectProps } from './custom-picker-select.props'

export const CustomPickerSelect = (props: CustomPickerSelectProps) => {

  return (<RNPickerSelect
    {...props}
  />)
}
