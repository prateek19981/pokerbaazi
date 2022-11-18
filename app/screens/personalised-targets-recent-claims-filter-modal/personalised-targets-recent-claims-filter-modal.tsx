import React, { useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CheckBox, CustomAnimatedText, CustomButton, CustomText, CustomTouchableOpacity, IconHeader, RNDateTimePickerModal, ScreenHeader, SwipeModal } from '@components'
import { DATE_FORMAT, Device, formatDate } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'

import { MENU_ITEM_HEIGHT } from '../home-cash-games-filter-modal/home-cash-games-filter-modal.styles'
import { makeStyles } from './personalised-targets-recent-claims-enquiry-filter-modal.styles'

export enum DATE_FILTERS {
  START_DATE = 'startDate',
  END_DATE = 'endDate',
}
export const filterOptions = ['Reward Type', 'Date']

interface RecentClaimFilterProps {
  isVisible: boolean
  isLoading: boolean
  onModalClose: () => void
  onApplyFilter: () => void
}

const prizeTypeFilters = [
  { key: 'prizeTypeRCB', title: 'RCB' },
  { key: 'prizeTypeRCC', title: 'RCC' },
  { key: 'prizeTypeTicket', title: 'Ticket' },
  { key: 'prizeTypeCommission', title: 'Commission' },
]

const RecentClaimsFilterModalComponent = observer((props: RecentClaimFilterProps) => {
  const { isVisible, isLoading, onApplyFilter, onModalClose } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { recentClaimsFiltersEdited, filtersUpdated } = store.PersonalisedTargetStore
  const animCurrentSection = useRef(new Animated.Value(0)).current
  const [currentSection, setCurrentSection] = useState(0)

  const [datePickerVisible, setDatePickerVisible] = useState('')
  const activeDatePicker = useRef('')

  const isStartDateFilterActive = datePickerVisible === DATE_FILTERS.START_DATE

  const onClear = useRef(() => {
    store.PersonalisedTargetStore.clearClaimsFilters()
  }).current

  const showDatePicker = useRef((type) => {
    activeDatePicker.current = type
    setDatePickerVisible(type)
  }).current

  const hideDatePicker = useRef(() => {
    setDatePickerVisible('')
  }).current

  const onConfirmDate = useRef((date) => {
    store.PersonalisedTargetStore.updateClaimsFilters({ [activeDatePicker.current]: date })
    hideDatePicker()
  }).current

  const PrizeTypeFilters = () => (
    <>
      {prizeTypeFilters.map((filter) => {
        const isSelected = recentClaimsFiltersEdited[filter.key]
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
            onPress={() => store.PersonalisedTargetStore.updateClaimsFilters({ [filter.key]: !isSelected })}
            containerStyle={styles.CheckBoxContainerStyle}
          />
        )
      })}
    </>
  )

  const FirstFilterSection = () => {
    return (
      <View style={styles.GameFormatContainer}>
        <PrizeTypeFilters />
      </View>
    )
  }

  const SecondFilterSection = () => {
    return (
      <View style={styles.DateFilterScreenContainer}>
        <CustomText style={styles.DateFromText}>From</CustomText>
        <CustomTouchableOpacity style={styles.DateFilterContainer} onPress={() => showDatePicker(DATE_FILTERS.START_DATE)}>
          <CustomText style={styles.DateText}>{formatDate(recentClaimsFiltersEdited.startDate, DATE_FORMAT.MM_DD_YYYY)}</CustomText>
          <Icon name={'calendar'} size={24} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />
        </CustomTouchableOpacity>

        <CustomText style={styles.DateToText}>To</CustomText>
        <CustomTouchableOpacity style={styles.DateFilterContainer} onPress={() => showDatePicker(DATE_FILTERS.END_DATE)}>
          <CustomText style={styles.DateText}>{formatDate(recentClaimsFiltersEdited.endDate, DATE_FORMAT.MM_DD_YYYY)}</CustomText>
          <Icon name={'calendar'} size={24} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />
        </CustomTouchableOpacity>

        <RNDateTimePickerModal
          date={new Date(recentClaimsFiltersEdited[datePickerVisible])}
          customCancelButtonIOS={() => null}
          pickerContainerStyleIOS={styles.PickerContainer}
          modalStyleIOS={styles.PickerModal}
          isVisible={!!datePickerVisible}
          mode="date"
          headerTextIOS={isStartDateFilterActive ? 'Select Start Date' : 'Select End Date'}
          display={Device.isIOS ? 'inline' : 'default'}
          minimumDate={new Date(isStartDateFilterActive ? 0 : recentClaimsFiltersEdited.startDate)}
          maximumDate={new Date(isStartDateFilterActive ? recentClaimsFiltersEdited.endDate : Date.now())}
          onConfirm={onConfirmDate}
          onCancel={hideDatePicker}
        />
      </View>
    )
  }

  const sections = [
    { modelKey: 'prizeType', render: FirstFilterSection },
    { modelKey: 'date', render: SecondFilterSection },
  ]

  const RightComponent = () => (
    <CustomTouchableOpacity onPress={onClear}>
      <CustomText style={styles.ClearAllButton}>Clear All</CustomText>
    </CustomTouchableOpacity>
  )

  const LeftComponent = () => (
    <IconHeader onPress={onModalClose} icon={'header-cross'} size={34} color={colors.palette.white} style={styles.IconBack} />
  )

  const renderFilter = () => {
    if (sections[currentSection]) {
      return sections[currentSection].render()
    }
    return <View />
  }

  const onSubmit = () => {
    onModalClose?.()
    onApplyFilter?.()
  }

  return (
    <SwipeModal
      tag={'RecentClaimsFilterModalComponent'}
      isVisible={isVisible}
      onBackdropPress={onModalClose}
      onModalHide={onModalClose}
      showHeader={false}
      containerStyle={styles.Container}
    >
      <View style={styles.ContentContainer}>
        <ScreenHeader
          title={'Filters'}
          rightComponent={<RightComponent />}
          leftComponent={<LeftComponent />}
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
                        color: isCurrentSection ? colors.inverseBlackWhiteColor : isDark ? colors.palette.greyA2 : colors.palette.grey70,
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
            disabled={!filtersUpdated}
            isLoading={isLoading}
            onPress={onSubmit}
            style={styles.ApplyButtonContainer}
            titleStyle={styles.ApplyButtonText}
            disabledContainerStyle={styles.DisabledApplyButtonContainer}
          />
        </View>
      </View>
    </SwipeModal>
  )
})

export const PersonalisedTargetsRecentClaimsFilterModal = React.memo(RecentClaimsFilterModalComponent)
