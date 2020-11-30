import React, { FunctionComponent, useEffect, useMemo } from 'react'
import { Modal, Text, TouchableOpacity, View, Platform } from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker'
import { styles } from './date-picker.style'
import { DatePickerProps } from './date-picker.props'

export const DatePicker: FunctionComponent<DatePickerProps> = (props) => {
  const { onDateChange, date, iosMode = 'date', androidMode = 'calendar', showPicker, onBackDropOrCancel, onDone, minDate, maxDate } = props

  return (
    <View style={styles.ViewContainer}>
      { Platform.OS === 'ios' && showPicker ? (
        <Modal
          visible={true}
          transparent
          animationType={'slide'}
        >
          <TouchableOpacity
            style={styles.ModalBackDrop}
            onPress={onBackDropOrCancel}
          />
          <View style={styles.ModalViewMiddle}>
            <TouchableOpacity
              onPress={onDone}
              hitSlop={{ top: 4, right: 4, bottom: 4, left: 4 }}
            >
              <Text
                allowFontScaling={false}
                style={styles.done}
              >
                Done
              </Text>
            </TouchableOpacity>
            <DateTimePicker
              maximumDate={maxDate}
              minimumDate={minDate}
              value={date}
              onChange={onDateChange}
              mode={iosMode}
            />
          </View>
        </Modal>
      ) : (
        <View/>
      )}
    </View>
  )
}
