import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CheckBox, CustomAnimatedText, CustomButton, CustomTouchableOpacity, IconHeader, RNDateTimePickerModal, ScreenHeader, SwipeModal } from '@components'
import { DATE_FORMAT, Device, formatDate } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'

import { makeStyles } from './recent-claims-enquiry-filter-modal.styles'
import { MENU_ITEM_HEIGHT } from '../home-cash-games-filter-modal/home-cash-games-filter-modal.styles'

export enum CLAIM_FILTERS {
  PRIZE_TYPE = 'type',
  DATE = 'date'
}
export enum DATE_FILTERS {
  START_DATE = 'startDate',
  END_DATE = 'endDate'
}
export const filterOptions = ['Reward Type', 'Date']

interface RecentClaimFilterProps {
  isVisible: boolean,
  onModalClose: () => void
}

const prizeTypeFilters = [
  { key: 'prizeTypeRCB', title: 'RCB' },
  { key: 'prizeTypeRCC', title: 'RCC' },
  { key: 'prizeTypeTicket', title: 'Ticket' },
  { key: 'prizeTypeCommission', title: 'Commission' },
]

const RecentClaimsFilterModalComponent = observer((props: RecentClaimFilterProps) => {
  const { isVisible, onModalClose } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { isLoadingRecentClaims } = store.PersonalisedTargetStore

  const filter = store.PersonalisedTargetStore.recentClaimsFilters
  const animCurrentSection = useRef(new Animated.Value(0)).current
  const [form, setForm] = useState<any>(filter)
  const [currentSection, setCurrentSection] = useState(0)

  const [datePickerVisible, setDatePickerVisible] = useState('')
  const activeDatePicker = useRef('')

  const isStartDateFilterActive = datePickerVisible === DATE_FILTERS.START_DATE

  const onClear = useRef(() => {
    store.PersonalisedTargetStore.clearClaimsFilters()
    setForm(filter)
  }).current

  useEffect(() => {
    if (isVisible) {
      setForm(filter)
    }
  }, [isVisible])

  const updateValue = useCallback((filterName, value, key = null) => {
    setForm(prevForm => {
      let newForm: ObjectType

      switch (filterName) {
        case 'prizeType':
          if (key === 'all') {
            const formatValues = prevForm[filterName]
            // formatFilterValues.forEach(key => { prevForm[key] = value })
            newForm = { ...prevForm, format: formatValues }
          } else {
            newForm = { ...prevForm, [key]: value, all: false }
          }
          break

        default:
          newForm = { ...prevForm, [key]: value }
          break
      }
      return newForm
    })
  }, [])

  const renderFirstFilterSection = () => {
    return (
      <View style={styles.GameFormatContainer}>
      {
        prizeTypeFilters.map(filter => {
          const isSelected = form[filter.key]
          return (
            <CheckBox
              key={filter.key}
              title={filter.title}
              textStyle={styles.SelectionTitle}
              checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              checkedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
              uncheckedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
              checked={isSelected}
              onPress={() => updateValue('prizeType', !isSelected, filter.key)}
              containerStyle={styles.CheckBoxContainerStyle}
            />
          )
        })
      }
    </View>
    )
  }

  const showDatePicker = useRef((type) => {
    activeDatePicker.current = type
    setDatePickerVisible(type)
  }).current

  const hideDatePicker = useRef(() => {
    setDatePickerVisible('')
  }).current

  const onConfirmDate = useRef((date) => {
    hideDatePicker()
    updateValue('date', [activeDatePicker.current], date)
  }).current

  const renderSecondFilterSection = () => {
    return (
      <View style={styles.DateFilterScreenContainer}>

      <Text style={styles.DateFromText}>From</Text>
      <CustomTouchableOpacity style={styles.DateFilterContainer} onPress={() => showDatePicker(DATE_FILTERS.START_DATE)}>
        <Text style={styles.DateText}>{formatDate(filter.startDate, DATE_FORMAT.MM_DD_YYYY)}</Text>
        <Icon name={'calendar'} size={24} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
      </CustomTouchableOpacity>

      <Text style={styles.DateToText}>To</Text>
      <CustomTouchableOpacity style={styles.DateFilterContainer} onPress={() => showDatePicker(DATE_FILTERS.END_DATE)}>
        <Text style={styles.DateText}>{formatDate(filter.endDate, DATE_FORMAT.MM_DD_YYYY)}</Text>
        <Icon name={'calendar'} size={24} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
      </CustomTouchableOpacity>

      <RNDateTimePickerModal
        date={new Date(filter[datePickerVisible])}
        customCancelButtonIOS={() => null}
        pickerContainerStyleIOS={styles.PickerContainer}
        modalStyleIOS={styles.PickerModal}
        isVisible={!!datePickerVisible}
        mode='date'
        headerTextIOS={isStartDateFilterActive ? 'Select Start Date' : 'Select End Date'}
        display={Device.isIOS ? 'inline' : 'default'}
        minimumDate={new Date(isStartDateFilterActive ? 0 : filter.startDate)}
        maximumDate={new Date(isStartDateFilterActive ? filter.endDate : Date.now())}
        onConfirm={onConfirmDate}
        onCancel={hideDatePicker}
      />

    </View>
    )
  }

  const sections = [
    {
      render: renderFirstFilterSection,
      modelKey: 'prizeType'
    },
    {
      render: renderSecondFilterSection,
      modelKey: 'date'
    }
  ]

  const getRightComponent = () => (
    <CustomTouchableOpacity onPress={onClear}>
      <Text style={styles.ClearAllButton}>Clear All</Text>
    </CustomTouchableOpacity>
  )

  const getLeftComponent = () => (
    <IconHeader
      onPress={onModalClose}
      icon={'header-cross'}
      size={34}
      color={colors.palette.white}
      style={styles.IconBack}
    />
  )

  const renderFilter = () => {
    if (sections[currentSection]) {
      return sections[currentSection].render()
    }

    return <View />
  }

  const onSubmit = () => {
    onModalClose?.()
    store.PersonalisedTargetStore.fetchRecentClaims(form)
  }

  return (
    <SwipeModal
      isVisible={isVisible}
      onBackdropPress={onModalClose}
      onModalHide={onModalClose}
      showHeader={false}
      containerStyle={styles.Container}
    >
      <View style={styles.ContentContainer}>
        <ScreenHeader
          title={'Filters'}
          rightComponent={getRightComponent()}
          leftComponent={getLeftComponent()}
          containerStyle={styles.HeaderContainer}
          isModal={true}
        />
        <View style={styles.FilterCategory}>
          <Animated.View style={styles.FilterOptions}>
            <Animated.View
              style={[
                styles.FilterCategoryIndicator,
                {
                  transform: [
                    {
                      translateY: animCurrentSection.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, MENU_ITEM_HEIGHT],
                      }),
                    },
                  ],
                },
              ]}
            />
            {filterOptions.map((title, index) => {
              const isCurrentSection = currentSection === index

              return (
                <CustomTouchableOpacity
                  key={index}
                  onPress={() => {
                    setCurrentSection(index)

                    Animated.timing(animCurrentSection, {
                      toValue: index,
                      duration: 200,
                      easing: Easing.inOut(Easing.circle),
                      useNativeDriver: true,
                    }).start()
                  }}
                  activeOpacity={1}
                  style={styles.Filter}
                >
                  <CustomAnimatedText
                    style={[
                      styles.FilterTitle,
                      {
                        color: isCurrentSection ? (colors.inverseBlackWhiteColor) : (isDark ? colors.palette.greyA2 : colors.palette.grey70),
                      },
                    ]}
                  >
                    {title}
                  </CustomAnimatedText>

                </CustomTouchableOpacity>
              )
            })}
          </Animated.View>
          <View style={styles.FilterOptionsTab}>{renderFilter()}</View>
        </View>

          <View style={styles.FooterContainer}>
            <CustomButton
              title={'APPLY'}
              type={'solid'}
              isLoading={isLoadingRecentClaims}
              onPress={onSubmit}
              style={styles.ApplyButtonContainer}
              titleStyle = {styles.ApplyButtonText}
            />
          </View>
      </View>
    </SwipeModal>
  )
})

export const RecentClaimsFilterModal = React.memo(RecentClaimsFilterModalComponent)
