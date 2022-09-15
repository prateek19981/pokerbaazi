import React, { useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomTouchableOpacity, RNDateTimePickerModal, Text } from '@components'
import { DATE_FORMAT, Device, formatDate } from '@utils'
import { Icon, useTheme } from '@theme'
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
  const { recentClaimsFiltersEdited, updateClaimsFilters } = store.PersonalisedTargetStore

  const { startDate, endDate } = recentClaimsFiltersEdited

  const [datePickerVisible, setDatePickerVisible] = useState('')
  const activeDatePicker = useRef('')

  const isStartDateFilterActive = datePickerVisible === DATE_FILTERS.START_DATE

  const hideDatePicker = useRef(() => {
    setDatePickerVisible('')
  }).current

  const onConfirmDate = useRef((date) => {
    hideDatePicker()
    updateClaimsFilters({ [activeDatePicker.current]: date })
  }).current

  const showDatePicker = useRef((type) => {
    activeDatePicker.current = type
    setDatePickerVisible(type)
  }).current

  return (
    <View style={styles.DateFilterScreenContainer}>

      <Text style={styles.DateFromText}>From</Text>
      <CustomTouchableOpacity style={styles.DateFilterContainer} onPress={() => showDatePicker(DATE_FILTERS.START_DATE)}>
        <Text style={styles.DateText}>{formatDate(startDate, DATE_FORMAT.MM_DD_YYYY)}</Text>
        <Icon name={'calendar'} size={24} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
      </CustomTouchableOpacity>

      <Text style={styles.DateToText}>To</Text>
      <CustomTouchableOpacity style={styles.DateFilterContainer} onPress={() => showDatePicker(DATE_FILTERS.END_DATE)}>
        <Text style={styles.DateText}>{formatDate(endDate, DATE_FORMAT.MM_DD_YYYY)}</Text>
        <Icon name={'calendar'} size={24} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
      </CustomTouchableOpacity>

      <RNDateTimePickerModal
        date={new Date(recentClaimsFiltersEdited[datePickerVisible])}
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
