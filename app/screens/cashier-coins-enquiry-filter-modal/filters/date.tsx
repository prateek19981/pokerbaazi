import React, { useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity, Icon, RNDateTimePickerModal } from '@components'
import { DATE_FORMAT, Device, formatDate } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './filters.styles'

export enum DATE_FILTERS {
  START_DATE = 'startDate',
  END_DATE = 'endDate'
}

export const DateFilter = () => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { coinEnquiryFiltersEdited } = store.UserStore

  const { startDate, endDate } = coinEnquiryFiltersEdited

  const [datePickerVisible, setDatePickerVisible] = useState('')
  const activeDatePicker = useRef('')

  const isStartDateFilterActive = datePickerVisible === DATE_FILTERS.START_DATE

  const hideDatePicker = useRef(() => {
    setDatePickerVisible('')
  }).current

  const onConfirmDate = useRef((date) => {
    hideDatePicker()
    store.UserStore.updateFilters({ [activeDatePicker.current]: date })
  }).current

  const showDatePicker = useRef((type) => {
    activeDatePicker.current = type
    setDatePickerVisible(type)
  }).current

  return (
    <View style={styles.DateFilterScreenContainer}>

      <CustomText style={styles.DateFromText}>From</CustomText>
      <CustomTouchableOpacity style={styles.DateFilterContainer} onPress={() => showDatePicker(DATE_FILTERS.START_DATE)}>
        <CustomText style={styles.DateText}>{formatDate(startDate, DATE_FORMAT.MM_DD_YYYY)}</CustomText>
        <Icon name={'calendar'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
      </CustomTouchableOpacity>

      <CustomText style={styles.DateToText}>To</CustomText>
      <CustomTouchableOpacity style={styles.DateFilterContainer} onPress={() => showDatePicker(DATE_FILTERS.END_DATE)}>
        <CustomText style={styles.DateText}>{formatDate(endDate, DATE_FORMAT.MM_DD_YYYY)}</CustomText>
        <Icon name={'calendar'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
      </CustomTouchableOpacity>

      <RNDateTimePickerModal
        date={new Date(coinEnquiryFiltersEdited[datePickerVisible])}
        customCancelButtonIOS={() => null}
        pickerContainerStyleIOS={styles.PickerContainer}
        modalStyleIOS={styles.PickerModal}
        isVisible={!!datePickerVisible}
        mode='date'
        headerTextIOS={isStartDateFilterActive ? 'Select Start Date' : 'Select End Date'}
        display={Device.isIOS ? 'inline' : 'default'}
        minimumDate={new Date(isStartDateFilterActive ? 0 : startDate)}
        maximumDate={new Date(isStartDateFilterActive ? endDate : Date.now())}
        onConfirm={onConfirmDate}
        onCancel={hideDatePicker}
      />

    </View>
  )
}
