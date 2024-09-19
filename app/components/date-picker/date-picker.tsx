import React, { FunctionComponent } from 'react'
import { Modal, View } from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { ModalAnimation } from '@baazi-games/rn-components-swipe-modal'

import { DatePickerProps } from './date-picker.props'
import { styles } from './date-picker.style'
import { Device } from '@baazi-games/rn-utils-device'

export const DatePicker: FunctionComponent<DatePickerProps> = (props) => {
  const { onDateChange, date, iosMode = 'date', androidMode = 'calendar', showPicker, onBackDropOrCancel, onDone, minDate, maxDate } = props
  if (!showPicker) return null
  return (
    <View style={styles.ViewContainer}>
      { Device.isIOS ? (
        <Modal
          visible={true}
          transparent
          animationType={ModalAnimation.SLIDE}
        >
          <CustomTouchableOpacity style={styles.ModalBackDrop} onPress={onBackDropOrCancel} />
          <View style={styles.ModalViewMiddle}>
            <CustomTouchableOpacity onPress={onDone} hitSlop={{ top: 4, right: 4, bottom: 4, left: 4 }}>
              <CustomText allowFontScaling={false} style={styles.done}>Done</CustomText>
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
            if (event.type === 'dismissed' || !date) {
              onBackDropOrCancel()
            } else {
              onDone()
              onDateChange(date)
            }
          }}
          mode={androidMode}
        />
      )}
    </View>
  )
}
