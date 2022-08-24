import React, { useState } from 'react'
import  {View} from 'react-native'

import { CustomTouchableOpacity, RNDateTimePickerModal, Text } from '@components'
import { DATE_FORMAT, Device, formatDate } from '@utils'
import { useTheme } from '@theme'
import {makeStyles} from '../../cashier-coin-enquiry.styles'
import DateRangeIcon from '../../assets/date-range-icon.svg'

type DateFilterProps = {
    startDate: string
    setStartDate: (date: string) => void
    endDate: string
    setEndDate: (date: string) => void
}

export const DateFilter = (props: DateFilterProps) => {
    const {startDate, setStartDate, endDate, setEndDate} = props
    const {colors, isDark} = useTheme()
    const styles = makeStyles(colors, isDark)
    const [isStartDatePickerVisible, setStartDatePickerVisibility] = useState(false)
    const [isEndDatePickerVisible, setEndDatePickerVisibility] = useState(false)

    const hideStartDatePicker = () => {
        setStartDatePickerVisibility(false)
      }
    
      const hideEndDatePicker = () => {
        setEndDatePickerVisibility(false)
      }
    
      const handleStartDateConfirm = (date) => {
        const selectedStartDate = formatDate(date, DATE_FORMAT.YYYY_MM_DD)
        hideStartDatePicker()
        const selectedEndDate = selectedStartDate > endDate ? selectedStartDate : endDate
        setEndDate(selectedEndDate)
        setStartDate(selectedStartDate)
      }
      
    
      const handleEndDateConfirm = (date) => {
    
        const selectedEndDate = formatDate(date, DATE_FORMAT.YYYY_MM_DD)
        hideEndDatePicker()
        const selectedStartDate = selectedEndDate < startDate ? selectedEndDate : startDate
        setEndDate(selectedEndDate)
        setStartDate(selectedStartDate)
      }

    return(
        <View style={styles.DateFilterScreenContainer}>
            <View>
                <Text style={styles.DateFromText}>
                    From
                </Text>
                <View style={styles.DateFilterContainer}>
                <Text style={styles.DateText}>{formatDate(startDate, DATE_FORMAT.MM_DD_YYYY)}</Text>
                <CustomTouchableOpacity style={styles.IconContainer} onPress={() => setStartDatePickerVisibility(true)}>
                    <DateRangeIcon fill={colors.palette.blue04} height={24} width={24} />
                </CustomTouchableOpacity>
                </View>
            </View>
            <View style={styles.DateToContainer}> 
                <Text style={styles.DateFromText}>
                    To
                </Text>
                <View style={styles.DateFilterContainer}>
                <Text style={styles.DateText}>{formatDate(endDate, DATE_FORMAT.MM_DD_YYYY)}</Text>
                <CustomTouchableOpacity style={styles.IconContainer} onPress={() => setEndDatePickerVisibility(true)}>
                    <DateRangeIcon fill={colors.palette.blue04} height={24} width={24} />
                </CustomTouchableOpacity>
                </View>
            </View>
            <RNDateTimePickerModal
                date={new Date(startDate)}
                customCancelButtonIOS={() => null}
                pickerContainerStyleIOS={styles.PickerContainer}
                modalStyleIOS={styles.PickerModal}
                isVisible={isStartDatePickerVisible}
                mode='date'
                headerTextIOS={'Select Start Date'}
                display={Device.isIOS ? 'inline' : 'default'}
                maximumDate={new Date()}
                onConfirm={handleStartDateConfirm}
                onCancel={hideStartDatePicker}
            />

            <RNDateTimePickerModal
                date={new Date(endDate)}
                customCancelButtonIOS={() => null}
                pickerContainerStyleIOS={styles.PickerContainer}
                modalStyleIOS={styles.PickerModal}
                isVisible={isEndDatePickerVisible}
                mode='date'
                headerTextIOS={'Select End Date'}
                display={Device.isIOS ? 'inline' : 'default'}
                maximumDate={new Date()}
                onConfirm={handleEndDateConfirm}
                onCancel={hideEndDatePicker}
            />
        </View>
    )
}