import React, { useRef, useState } from 'react'

import { CustomText, CustomTouchableOpacity, CustomView, Icon, RNDateTimePickerModal, SwipeModal } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './action-history-filter-modal.styles'
import { AICActionHistoryType, ACTION_HISTORY_FILTERS, ACTION_HISTORY_FILTERS_DEFAULT_STATE, ACTION_HISTORY_FILTER_TYPE } from '@constants'
import { DATE_FORMAT, Device, formatDate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

export interface ActionHistoryFilterModalProps {
  visible: boolean
  closeModal: any
  transactionType: AICActionHistoryType
  filters: any
  updateFilterValues: FunctionType
  resetFilters: FunctionType
}

const getLastFinancialYear = () => {
  const today = new Date()
  const currentMonth = today.getMonth() + 1 // Months are zero-based in JavaScript

  // Determine the start date of the last financial year (April 1st of the previous year)
  const lastFinancialYearStart = new Date(today.getFullYear() - 1, currentMonth >= 4 ? 3 : -9, 1)

  // Determine the end date of the last financial year (March 31st of the current year)
  const lastFinancialYearEnd = new Date(today.getFullYear(), currentMonth >= 4 ? 2 : -10, 31)

  lastFinancialYearStart.setHours(0, 0, 0, 0)
  lastFinancialYearEnd.setHours(23, 59, 59, 999)

  return {
    start: lastFinancialYearStart,
    end: lastFinancialYearEnd
  }
}

export const ActionHistoryFilterModal: React.FunctionComponent<ActionHistoryFilterModalProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()

  const { closeModal, transactionType, filters, updateFilterValues, resetFilters } = props

  const [isVisible, setIsVisible] = useState(true)
  const [filterColumn, setFilterColumn] = useState(ACTION_HISTORY_FILTER_TYPE.CATEGORY)
  const [isCustomDateSelected, setIsCustomDateSelected] = useState(filters[ACTION_HISTORY_FILTER_TYPE.DURATION] === 'customDate')
  const [startDate, setStartDate] = useState(filters[ACTION_HISTORY_FILTER_TYPE.DURATION] === 'customDate' ? new Date(filters.fromDate) : new Date())
  const [endDate, setEndDate] = useState(filters[ACTION_HISTORY_FILTER_TYPE.DURATION] === 'customDate' ? new Date(filters.toDate) : new Date())
  const [datePickerVisible, setDatePickerVisible] = useState('')

  const activeDatePicker = useRef('')

  const transactionFilters = ACTION_HISTORY_FILTERS

  const [filterValues, setFilterValues] = useState({
    ...ACTION_HISTORY_FILTERS_DEFAULT_STATE,
    [ACTION_HISTORY_FILTER_TYPE.CATEGORY]: transactionType,
    ...filters
  })
  const isStartDateFilterActive = datePickerVisible === 'fromDate'

  const onModalClose = () => {
    setIsVisible(false)
    closeModal()
  }

  const onClickFilterRow = (item) => {
    if (filterColumn === ACTION_HISTORY_FILTER_TYPE.DURATION) {
      if (item.key !== 'customDate') {
        const { fromDate, toDate } = item.getDates()
        setFilterValues({ ...filterValues, fromDate, toDate, [filterColumn]: item.key })
        setIsCustomDateSelected(false)
      } else {
        setIsCustomDateSelected(true)
        setFilterValues({ ...filterValues, [filterColumn]: item.key })
      }
    } else {
      setFilterValues({ ...filterValues, [filterColumn]: item.key })
    }

  }

  const hideDatePicker = useRef(() => {
    setDatePickerVisible('')
  }).current

  const showDatePicker = useRef((type) => {
    activeDatePicker.current = type
    setDatePickerVisible(type)
  }).current

  const onConfirmDate = useRef((date) => {
    hideDatePicker()
    activeDatePicker.current === 'fromDate' ? setStartDate(date) : setEndDate(date)
  }).current

  const onApplyFilters = () => {
    // trackEventCleverTap(TRACK_EVENTS.FILTER_APPLIED, rootStore?.AuthStore, {
    //   sort: filterValues[ACTION_HISTORY_FILTER_TYPE.SORT],
    //   category: filterValues[ACTION_HISTORY_FILTER_TYPE.CATEGORY],
    //   duration: filterValues[ACTION_HISTORY_FILTER_TYPE.DURATION],
    // })
    let updatedFilterValues = filterValues
    if (updatedFilterValues[ACTION_HISTORY_FILTER_TYPE.DURATION] === 'customDate') {
      const fromDate = new Date(startDate)
      const toDate = new Date(endDate)
      fromDate.setHours(0, 0, 0)
      toDate.setHours(23, 59, 59)
      updatedFilterValues = { ...updatedFilterValues, fromDate, toDate }
    }
    updateFilterValues(updatedFilterValues)
    onModalClose()
  }

  const onResetFilters = () => {
    resetFilters()
    onModalClose()
  }

  const renderFilterRow = (item, index, length) => {
    const { key, title } = item
    const isSelected = key === filterValues[filterColumn]
    return (
      <CustomView key={key} >
        <CustomTouchableOpacity onPress={() => onClickFilterRow(item)} style={[styles.FilterRow, index !== length - 1 && styles.BottomBorder]}>
          <Icon name={isSelected ? 'radio-checked' : 'radio-unchecked'} size={18} color={isSelected ? colors.palette.yellowB5 : colors.palette.gre7A7}/>
          <CustomText style={styles.FilterRowText}>{title}</CustomText>
        </CustomTouchableOpacity>
        {key === 'customDate' && isCustomDateSelected &&
          <CustomView style={styles.CustomDateContainer}>
            <CustomTouchableOpacity style={styles.DateContainer} onPress={() => showDatePicker('fromDate')}>
              <CustomText style={styles.DateText}>{formatDate(startDate, DATE_FORMAT.MMM_DD_YYYY)}</CustomText>
              <CustomView style={styles.IconContainer}>
                <Icon name={'calendar'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.yellowB5}/>
              </CustomView>
            </CustomTouchableOpacity>
            <CustomView style={styles.DateSeparator}/>
            <CustomTouchableOpacity style={styles.DateContainer} onPress={() => showDatePicker('endDate')}>
              <CustomText style={styles.DateText}>{formatDate(endDate, DATE_FORMAT.MMM_DD_YYYY)}</CustomText>
              <CustomView style={styles.IconContainer}>
                <Icon name={'calendar'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.yellowB5}/>
              </CustomView>
            </CustomTouchableOpacity>
          </CustomView>
        }
      </CustomView>
    )
  }

  const renderFilterHeading = ({ label, key }) => {
    const isSelected = key === filterColumn
    return (
      <CustomTouchableOpacity key={key} onPress={() => setFilterColumn(key)} style={[styles.FilterHeading, isSelected && styles.SelectedFilter]}>
        {isSelected && <CustomView style={styles.SelectedFilterLine} />}
        <CustomText style={[styles.FilterHeadingText, isSelected && styles.SelectedFilterHeadingText]}>{label}</CustomText>
        {filterValues[key] !== ACTION_HISTORY_FILTERS_DEFAULT_STATE[key] && <CustomView style={styles.TickIcon}><Icon name={'tick'} color={colors.palette.green0F} size={18}/></CustomView>}
      </CustomTouchableOpacity>
    )
  }

  return (
    <SwipeModal
      tag={'CashierTransactionDetailsDialogue'}
      isVisible={isVisible}
      onBackdropPress={onModalClose}
      onModalHide={onModalClose}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.FilterModalContainer}
    >
      <CustomView style={styles.FilterModal}>
        <CustomView>
          <CustomView style={styles.Dragger} />
          <CustomText style={styles.FiltersHeading}>{'Filters/Sorting'}</CustomText>
        </CustomView>

        <CustomView style={styles.FilterDetailsContainer}>
          <CustomView style={styles.FilterHeadingContainer}>
            {Object.keys(transactionFilters).map((key) => renderFilterHeading(transactionFilters[key]))}
          </CustomView>
          <CustomView style={styles.FilterRowContainer}>
            {transactionFilters[filterColumn].filters.map((item, index) => renderFilterRow(item, index, transactionFilters[filterColumn].filters.length))}
          </CustomView>
        </CustomView>

        <CustomView style={styles.BottomCTAContainer}>
          <CustomTouchableOpacity onPress={onResetFilters} style={styles.ResetButton}>
            <CustomText style={styles.ResetText}>{'Reset'}</CustomText>
          </CustomTouchableOpacity>
          <CustomView style={styles.Gap} />
          <CustomTouchableOpacity onPress={onApplyFilters} style={styles.ApplyButton}>
            <CustomText style={styles.ApplyText}>{'Apply'}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
      <RNDateTimePickerModal
        date={new Date(isStartDateFilterActive ? startDate : endDate)}
        customCancelButtonIOS={() => null}
        pickerContainerStyleIOS={styles.PickerContainer}
        modalStyleIOS={styles.PickerModal}
        isVisible={!!datePickerVisible}
        mode='date'
        headerTextIOS={isStartDateFilterActive ? 'Select Start Date' : 'Select End Date'}
        display={Device.isIOS ? 'inline' : 'default'}
        minimumDate={new Date(isStartDateFilterActive ? getLastFinancialYear().start : startDate)}
        maximumDate={new Date(isStartDateFilterActive ? endDate : Date.now())}
        onConfirm={onConfirmDate}
        onCancel={hideDatePicker}
      />
    </SwipeModal>
  )
}
