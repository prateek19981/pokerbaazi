import React, { useState } from 'react'
import { CustomFastText, CustomTouchableOpacity, CustomView, Icon, RNDateTimePickerModal } from '@components'
import { FILTER_DISABLED_COLOR, FILTER_NOT_SELECTED_COLOR, FILTER_SELECTED_COLOR, styles } from './custom-filter.styles'

import {
  checkIsBefore,
  checkIsDayBeforeYesterday,
  checkIsToday,
  checkIsYesterday,
  DATE_FORMAT,
  formatDate,
  isDateValid,
  Logger,
  parseDateFromFormat,
  subtractFromDate,
  TIME_HANDS
} from '@services'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'
import { dayBeforeYesterday, dayBeforeYesterdayFormatted, today, twoDaysBeforeYesterday, yesterday } from '@constants'

interface FilterItemProps {
  filterName?: string
  isCalendar?: boolean
  isDisabled?: boolean
  isSelected: boolean
  onPress: () => void
}
interface CustomFilterProps {
  npsStartDate: string
  selectedDate: string
  setSelectedDate: React.Dispatch<React.SetStateAction<string>>
}

const FilterItem: React.FC<FilterItemProps> = (props) => {
  const { filterName = '', isCalendar = false, isDisabled = false, isSelected = false, onPress } = props
  const containerStyle = isDisabled ? styles.FilterDisabled : isSelected ? styles.FilterSelected : styles.FilterNotSelected
  const filterTextStyle = isDisabled ? styles.FilterTextDisabled : isSelected ? styles.FilterTextSelected : styles.FilterTextNotSelected
  const iconColor = isDisabled ? FILTER_DISABLED_COLOR : isSelected ? FILTER_SELECTED_COLOR : FILTER_NOT_SELECTED_COLOR

  return (
    <CustomTouchableOpacity disabled={isDisabled} onPress={onPress} style={containerStyle}>
      {isCalendar ? <Icon name={'calendar-icon'} color={iconColor} size={12} /> : null}
      <CustomFastText style={filterTextStyle}>{filterName}</CustomFastText>
    </CustomTouchableOpacity>
  )
}

export const CustomFilter: React.FC<CustomFilterProps> = (props) => {
  const store = useStores()
  const { selectedDate, setSelectedDate, npsStartDate = yesterday } = props
  const [isCalendarVisible, setIsCalendarVisible] = useState(false)
  const isNpsStartedDayBeforeYesterday = npsStartDate === dayBeforeYesterday
  const isCustomDateSelected = checkIsBefore(selectedDate, subtractFromDate(null, 2, TIME_HANDS.DAYS, DATE_FORMAT.YYYY_MM_DD))
  const isSelectCalendarDisabled = npsStartDate === today || npsStartDate === yesterday || npsStartDate === dayBeforeYesterday
  const isBeforeYesterdayDisabled = npsStartDate === today || npsStartDate === yesterday

  const selectTodayFilter = (): void => {
    setSelectedDate(today)
    trackEventCleverTap(TRACK_EVENTS.NPS_WINNER_CALENDER_CLICKED, store.AuthStore, {
      date: today,
      action: 'date_selected'
    })
  }

  const selectYesterdayFilter = (): void => {
    setSelectedDate(yesterday)
    trackEventCleverTap(TRACK_EVENTS.NPS_WINNER_CALENDER_CLICKED, store.AuthStore, {
      date: yesterday,
      action: 'date_selected'
    })
  }

  const selectBeforeYesterdayFilter = (): void => {
    setSelectedDate(dayBeforeYesterday)
    trackEventCleverTap(TRACK_EVENTS.NPS_WINNER_CALENDER_CLICKED, store.AuthStore, {
      date: dayBeforeYesterday,
      action: 'date_selected'
    })
  }

  const handleCalendarPress = (): void => {
    setIsCalendarVisible(true)
  }

  const hideCalendar = (): void => {
    setIsCalendarVisible(false)
  }

  const onDateSelect = (date?: Date): void => {
    if (!date) {
      Logger.log('[nps winner]: calendar date invalid', JSON.stringify(date))
      hideCalendar()
      return
    }
    const formattedDate = formatDate(date, DATE_FORMAT.YYYY_MM_DD)
    if (!isDateValid(formattedDate, DATE_FORMAT.YYYY_MM_DD)) {
      Logger.log('[nps winner]: calendar date format error', JSON.stringify(date))
      hideCalendar()
      return
    }
    setSelectedDate(formattedDate)
    trackEventCleverTap(TRACK_EVENTS.NPS_WINNER_CALENDER_CLICKED, store.AuthStore, {
      date: formattedDate,
      action: 'date_selected'
    })
    hideCalendar()
  }

  return (
    <>
      <CustomView style={styles.AbsoluteCalendar}>
        {!isNpsStartedDayBeforeYesterday && (
          <RNDateTimePickerModal
            // type prop does not exist in a library but getting type error, if not used.
            type=""
            date={parseDateFromFormat(selectedDate, DATE_FORMAT.YYYY_MM_DD)}
            customCancelButtonIOS={() => null}
            pickerContainerStyleIOS={styles.PickerContainer}
            modalStyleIOS={styles.PickerModal}
            isVisible={isCalendarVisible}
            mode={'date'}
            headerTextIOS={translate('nps.npsDailyWinners.selectDate')}
            display={Device.isIOS ? 'inline' : 'default'}
            minimumDate={parseDateFromFormat(npsStartDate, DATE_FORMAT.YYYY_MM_DD)}
            maximumDate={parseDateFromFormat(twoDaysBeforeYesterday, DATE_FORMAT.YYYY_MM_DD)}
            onConfirm={onDateSelect}
            onCancel={hideCalendar}
          />
        )}
      </CustomView>
      <CustomView style={styles.FilterGroup}>
        <FilterItem
          filterName={translate('nps.npsDailyWinners.today')}
          isSelected={checkIsToday(selectedDate, DATE_FORMAT.YYYY_MM_DD)}
          onPress={selectTodayFilter}
        />
        <FilterItem
          filterName={translate('nps.npsDailyWinners.yesterday')}
          isSelected={checkIsYesterday(selectedDate, DATE_FORMAT.YYYY_MM_DD)}
          onPress={selectYesterdayFilter}
        />
        <FilterItem
          isDisabled={isBeforeYesterdayDisabled}
          filterName={dayBeforeYesterdayFormatted}
          isSelected={checkIsDayBeforeYesterday(selectedDate, DATE_FORMAT.YYYY_MM_DD)}
          onPress={selectBeforeYesterdayFilter}
        />
        <FilterItem
          isCalendar
          isDisabled={isSelectCalendarDisabled}
          filterName={
            isCustomDateSelected ? formatDate(selectedDate, DATE_FORMAT.DD_Mmm_YYYY) : translate('nps.npsDailyWinners.selectDate')
          }
          isSelected={isCustomDateSelected}
          onPress={handleCalendarPress}
        />
      </CustomView>
    </>
  )
}
