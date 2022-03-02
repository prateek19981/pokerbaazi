import DateTimePicker from '@react-native-community/datetimepicker'
import React, { FunctionComponent } from 'react'
import { Modal, Platform, Text, View } from 'react-native'
import { DatePickerProps } from './date-picker.props'
import { styles } from './date-picker.style'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

export const DatePicker: FunctionComponent<DatePickerProps> = (props) => {
  const { onDateChange, date, iosMode = 'date', androidMode = 'calendar', showPicker, onBackDropOrCancel, onDone, minDate, maxDate } = props
  if (!showPicker) return null
  return (
    <View style={styles.ViewContainer}>
      { Platform.OS === 'ios' ? (
        <Modal
          visible={true}
          transparent
          animationType={'slide'}
        >
          <CustomTouchableOpacity style={styles.ModalBackDrop} onPress={onBackDropOrCancel} />
          <View style={styles.ModalViewMiddle}>
            <CustomTouchableOpacity onPress={onDone} hitSlop={{ top: 4, right: 4, bottom: 4, left: 4 }}>
              <Text allowFontScaling={false} style={styles.done}>Done</Text>
            </CustomTouchableOpacity>
          </View>
          <DateTimePicker
            maximumDate={maxDate}
            minimumDate={minDate}
            value={date}
            onChange={(event, date) => { onDateChange(date) }}
            mode={iosMode}
            display="spinner"
          />
        </Modal>
      ) : (
        <DateTimePicker
          maximumDate={maxDate}
          minimumDate={minDate}
          value={date}
          onChange={(event, date) => {
            if (date) {
              onDone()
              onDateChange(date)
            } else {
              onBackDropOrCancel()
            }
          }}
          mode={androidMode}
        />
      )}
    </View>
  )
}
