import React from 'react'
import DateTimePickerModal, { ReactNativeModalDateTimePickerProps } from 'react-native-modal-datetime-picker'

type RNDateTimePickerModalProps = {
  headerTextIOS : string
}
export const RNDateTimePickerModal = (props: RNDateTimePickerModalProps & ReactNativeModalDateTimePickerProps) => (
  <DateTimePickerModal {...props}/>
)
