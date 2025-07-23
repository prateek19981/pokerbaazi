import {
  ILazyLoadedModalChildProps,
  SwipeModalRef,
  SwipeModal,
  createLazyLoadedModal,
  ModalAnimation,
  CustomView,
  CustomFastText,
  CustomButton,
  CustomTouchableOpacity,
  Icon,
  RNDateTimePickerModal,
  RangeSlider,
  SliderType
} from '@components'
import React, { forwardRef, JSX, useCallback, useEffect, useRef, useState } from 'react'
import {
  MyTicketsFilterOptions,
  MyTicketsDefaultFilterConfig,
  MY_TICKETS_FILTER_TYPE,
  InitialBuyIn,
  SelectedFilters,
  BuyInValueProps,
  MyTicketsOpenFilterType,
  DEFAULT_ACTIVE_FILTERS,
  DEFAULT_PAST_FILTERS
} from '@constants'
import { colors } from '@theme'
import { DATE_FORMAT, formatDate, getTimeStamp } from '@services'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { styles } from './my-tickets-filter-modal.styles'
import { cloneDeep } from 'lodash'
export interface FilterModalRefProps {
  show: () => void
  hide: () => void
}

export interface FilterModalProps extends ILazyLoadedModalChildProps {
  data: MyTicketsFilterOptions
  type: MyTicketsOpenFilterType
  onModalClose: () => void
}

export interface IFilterModal extends FilterModalProps {
  hide: () => void
  visible: boolean
}

const FilterModalComponent = observer(forwardRef<SwipeModalRef, IFilterModal>((props, ref): JSX.Element => {
  const { hide, data, onModalUnmount, type, onModalClose } = props
  const isActive = type === MyTicketsOpenFilterType.ACTIVE
  const store = useStores()
  const [filterColumn, setFilterColumn] = useState(MY_TICKETS_FILTER_TYPE.BUY_IN)
  const { activeFilters, pastFilters, activeBuyInValues, pastBuyInValues } = store.UserTicketsV2Store || {}
  const [buyInValues, setBuyInValues] = useState<BuyInValueProps>(isActive ? cloneDeep(activeBuyInValues) : cloneDeep(pastBuyInValues))
  const [filterValues, setFilterValues] = useState<MyTicketsDefaultFilterConfig>(isActive ? cloneDeep(activeFilters) : pastFilters)
  const [isCustomDateSelected, setIsCustomDateSelected] = useState(filterValues[MY_TICKETS_FILTER_TYPE.DATE_RANGE] === 'customDate')
  const [startDate, setStartDate] = useState(new Date())
  const [endDate, setEndDate] = useState(new Date())
  const [datePickerVisible, setDatePickerVisible] = useState<string>('')
  const activeDatePicker = useRef('')

  useEffect(() => {
    if ( isActive) {
      setBuyInValues(activeFilters[MY_TICKETS_FILTER_TYPE.BUY_IN] || InitialBuyIn)
    } else {
      setBuyInValues(pastFilters[MY_TICKETS_FILTER_TYPE.BUY_IN] || InitialBuyIn)
    }
  }, [])

  const onModalHide = useRef(() => {
    hide && hide()
    onModalClose()
  }).current

  const onClickFilterRow = (item): void => {
    if (filterColumn === MY_TICKETS_FILTER_TYPE.DATE_RANGE) {
      const { fromDate, toDate } = item.getDates()
      const from  = getTimeStamp(fromDate)
      const to = getTimeStamp(toDate)

      setFilterValues({ ...filterValues, fromDate: from, toDate: to, [filterColumn]: item.key })
      if (item.key === 'customDate') {
        setIsCustomDateSelected(true)
      } else {
        setIsCustomDateSelected(false)
      }
    } else {
      setFilterValues({ ...filterValues, [filterColumn]: item.key })
    }

  }

  const renderFilterHeading = ({ label, key }): JSX.Element => {
    const isSelected = key === filterColumn
    const timeKey = isActive ? 'Start Time' : 'Updated Date'
    const defaultFilters = isActive ? DEFAULT_ACTIVE_FILTERS : DEFAULT_PAST_FILTERS
    const newLabel = key === MY_TICKETS_FILTER_TYPE.DATE_RANGE ? timeKey : label

    let showTick = false
    if (key === MY_TICKETS_FILTER_TYPE.BUY_IN) {
      showTick = buyInValues.min !== (isActive ? activeBuyInValues.min : pastBuyInValues.min) ||
                 buyInValues.max !== (isActive ? activeBuyInValues.max : pastBuyInValues.max)
    } else {
      showTick = filterValues[key] !== defaultFilters[key]
    }

    return (
      <CustomTouchableOpacity
        key={`filter-${newLabel}`}
        onPress={() => setFilterColumn(key)}
        style={[styles.FilterHeading, isSelected && styles.SelectedFilter]}
      >
        {isSelected && <CustomView style={styles.SelectedFilterLine} />}
        <CustomFastText style={[styles.FilterHeadingText, isSelected && styles.SelectedFilterHeadingText]}>{newLabel}</CustomFastText>
        {showTick && (
          <CustomView style={styles.TickIcon}>
            <Icon name={'tick'} color={colors.palette.green0F} size={18}/>
          </CustomView>
        )}
      </CustomTouchableOpacity>
    )
  }

  const applyFilter = (): void => {
    const selectedFilters: SelectedFilters = {
      ...filterValues,
      fromDate: isCustomDateSelected ? startDate : filterValues.fromDate,
      toDate: isCustomDateSelected ? endDate : filterValues.toDate,
      [MY_TICKETS_FILTER_TYPE.BUY_IN]: {
        min: buyInValues.min,
        max: buyInValues.max
      }
    }
    setBuyInValues({
      min: buyInValues.min,
      max: buyInValues.max
    })

    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_FILTERS_APPLIED, store.AuthStore, {
      filters: JSON.stringify(selectedFilters)
    })

    if (isActive) {
      store.UserTicketsV2Store.setActiveTicketsFilter(selectedFilters)
    } else {
      store.UserTicketsV2Store.setPastTicketsFilter(selectedFilters)
    }
    onModalHide()
  }

  const resetFilter = (): void => {
    setBuyInValues(isActive ? activeBuyInValues : pastBuyInValues)
    if (isActive) {
      store.UserTicketsV2Store.resetActiveTicketsFilter()
    } else {
      store.UserTicketsV2Store.resetPastTicketsFilter()
    }
    onModalHide()
  }

  const isStartDateFilterActive = datePickerVisible === 'fromDate'

  const hideDatePicker = useRef(() => {
    setDatePickerVisible('')
  }).current

  const showDatePicker = (type): void => {
    activeDatePicker.current = type
    setDatePickerVisible(type)
  }

  const onConfirmDate = useRef((date) => {
    hideDatePicker()
    activeDatePicker.current === 'fromDate' ? setStartDate(date) : setEndDate(date)
  }).current

  const renderFilterRow = (item, index, length): JSX.Element => {
    const { key, title } = item
    const isSelected = key === filterValues[filterColumn]

    return (
      <CustomView key={`filter-row-${item}-${index}`}>
        <CustomTouchableOpacity
          onPress={() => onClickFilterRow(item)}
          style={[styles.FilterRow, index !== length - 1 && styles.BottomBorder]}
        >
          <Icon
            name={isSelected ? 'radio-checked' : 'radio-unchecked'}
            size={18}
            color={isSelected ? colors.palette.blue67 : colors.palette.gre7A7}
          />
          <CustomFastText style={styles.FilterRowText}>{title}</CustomFastText>
        </CustomTouchableOpacity>
        {key === 'customDate' && isCustomDateSelected && (
          <CustomView style={styles.CustomDateContainer}>
            <CustomTouchableOpacity style={styles.DateContainer} onPress={() => showDatePicker('fromDate')}>
              <CustomFastText style={styles.DateText}>{formatDate(startDate, DATE_FORMAT.MMM_DD_YYYY)}</CustomFastText>
              <CustomView style={styles.IconContainer}>
                <Icon name={'calendar'} size={20} color={colors.palette.blue04} />
              </CustomView>
            </CustomTouchableOpacity>
            <CustomView style={styles.DateSeparator} />
            <CustomTouchableOpacity style={styles.DateContainer} onPress={() => showDatePicker('endDate')}>
              <CustomFastText style={styles.DateText}>{formatDate(endDate, DATE_FORMAT.MMM_DD_YYYY)}</CustomFastText>
              <CustomView style={styles.IconContainer}>
                <Icon name={'calendar'} size={20} color={colors.palette.blue04} />
              </CustomView>
            </CustomTouchableOpacity>
          </CustomView>
        )}
      </CustomView>
    )
  }

  const handleChange = useCallback((value, isMinimum): void => {
    if (isMinimum) {
      buyInValues.min = value
    } else {
      buyInValues.max = value
    }
  }, [buyInValues])

  const maxVal = isActive ? activeBuyInValues.max : pastBuyInValues.max

  return (
    <SwipeModal
      tag={'MyTicketsRefundModal'}
      ref={ref}
      isVisible
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalUnmount}
      animationOffset={-500}
      showHeader={false}
      springConfig={{ mass: 0.4 }}
      inOutAnimation={ModalAnimation.SPRING}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.Container}>
        <CustomView style={styles.Dragger} />
        <CustomView style={styles.ModalHeaderContainer}>
          <CustomFastText style={styles.ModalHeaderText}>Filters/Sorting</CustomFastText>
        </CustomView>
        <CustomView style={styles.FilterDetailsContainer}>
          <CustomView style={styles.FilterHeadingContainer}>{Object.keys(data).map((key) => renderFilterHeading(data?.[key]))}</CustomView>
          <CustomView style={styles.FilterRowContainer}>
            {filterColumn === MY_TICKETS_FILTER_TYPE.BUY_IN && (
              <CustomView style={styles.BuyInContainer}>
                <CustomView style={styles.BuyInValueContainer}>
                  <CustomFastText style={styles.BuyInHeader}>Selected Buy-in range</CustomFastText>
                </CustomView>
                <CustomView style={styles.Slider}>
                  <RangeSlider
                    activeColor={colors.palette.blue188}
                    inActiveColor={colors.palette.grey9D}
                    min={0}
                    max={maxVal}
                    minIntValue={buyInValues.min}
                    showMaxValue={true}
                    showMinValue={true}
                    labelTextStyle={styles.BuyInValuesText}
                    minLabelStyle={styles.MinLabel}
                    maxLabelStyle={styles.MaxLabel}
                    maxIntValue={buyInValues.max}
                    minThumb={'rg_thumb_icon'}
                    maxThumb={'rg_thumb_icon'}
                    single={false}
                    thumbHeight={22}
                    thumbWidth={22}
                    sliderType={SliderType.REANIMATED}
                    step={100}
                    barHeight={4}
                    onValueChange={(value, isMinimum) => handleChange(value, isMinimum)}
                    sliderWidth={Device.screenWidth / 2}
                  />
                </CustomView>

              </CustomView>
            )}

            {data[filterColumn]?.filters.map((item, index) => renderFilterRow(item, index, data[filterColumn]?.filters.length))}
          </CustomView>
        </CustomView>
        <CustomView style={styles.FooterButtonContainer}>
          <CustomButton title={'Reset'} type="outline" style={styles.BottomBtn} titleStyle={styles.ResetButtonText} onPress={resetFilter} />
          <CustomButton title={'Apply'} type="solid" style={styles.BottomBtn} titleStyle={styles.ApplyButtonText} onPress={applyFilter} />
        </CustomView>
      </CustomView>
      <RNDateTimePickerModal
        type="mode"
        date={new Date(isStartDateFilterActive ? startDate : endDate)}
        customCancelButtonIOS={() => null}
        pickerContainerStyleIOS={styles.PickerContainer}
        modalStyleIOS={styles.PickerModal}
        isVisible={!!datePickerVisible}
        mode="date"
        headerTextIOS={isStartDateFilterActive ? 'Select Start Date' : 'Select End Date'}
        display={Device.isIOS ? 'inline' : 'default'}
        minimumDate={
          isStartDateFilterActive
            ? isActive
              ? new Date()
              : new Date(new Date().setFullYear(new Date().getFullYear() - 1))
            : startDate
        }
        maximumDate={
          isStartDateFilterActive
            ? isActive
              ? new Date(new Date().setFullYear(new Date().getFullYear() + 1))
              : new Date()
            : isActive
              ? new Date(new Date().setFullYear(new Date().getFullYear() + 1))
              : new Date()
        }
        onConfirm={onConfirmDate}
        onCancel={hideDatePicker}
      />
    </SwipeModal>
  )
}))

export const MyTicketsFilterModal = createLazyLoadedModal<IFilterModal, FilterModalRefProps>(FilterModalComponent)
