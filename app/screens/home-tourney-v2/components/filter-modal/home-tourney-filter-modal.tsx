import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, StyleSheet, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import cloneDeep from 'lodash/cloneDeep'

import { CheckBox, CustomAnimatedText, CustomText, CustomTouchableOpacity, IconHeader, Icon, ScreenHeader, SwipeModal } from '@components'
import { fonts, useTheme } from '@theme'

import { categoryFilterValues, filterOptions, formatFilterValues, gameTypeFilterValues, sortByValues, buyInFilterValues } from './home-tourney-filter-modal.presets'

import { makeStyles, MENU_ITEM_HEIGHT } from './home-tourney-filter-modal.styles'
import { ListTournamentsRequestParams } from '../../constants'
import { getNumSelectedFilters } from '../../utils/home-tourney-utils'

interface HomeTourneyFilterModalProps {
  isVisible: boolean
  onModalClose: () => void
  filterDetails: any
  resetFilters: () => void
  requestTypeFilters: ListTournamentsRequestParams
  onSubmitFilterModal: (filterDetails: any, requestTypeFilters: ListTournamentsRequestParams) => void
}

export const HomeTourneyFilterModal = observer((props: HomeTourneyFilterModalProps) => {

  const { isVisible, onModalClose, filterDetails, resetFilters, requestTypeFilters, onSubmitFilterModal } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const requestParams = useRef(cloneDeep(requestTypeFilters)).current

  const animCurrentSection = useRef(new Animated.Value(0)).current
  const [form, setForm] = useState<any>(cloneDeep(filterDetails))
  const [currentSection, setCurrentSection] = useState(0)

  const onSubmit = () => {
    onModalClose?.()
    onSubmitFilterModal(form, requestParams)
  }

  const onClear = () => {
    onModalClose?.()
    resetFilters()
    setForm(cloneDeep(filterDetails))
  }

  useEffect(() => {
    if (isVisible) {
      setForm(cloneDeep(filterDetails))
    }
  }, [isVisible])

  const updateValue = useCallback((filterName, value, key, filterType) => {
    setForm(prevForm => {
      let newForm: ObjectType

      switch (filterName) {
        case 'SortBy':
          newForm = { ...prevForm, sortBy: value }
          break

        case 'Format': {
          const count = prevForm.totalFilterCount
          if (key === 'all') {
            const formatValues = prevForm[filterName]
            // formatFilterValues.forEach(key => { prevForm[key] = value })
            newForm = { ...prevForm, format: formatValues, totalFilterCount: value ? count + 1 : count - 1 }
          } else {
            newForm = { ...prevForm, [key]: value, all: false, totalFilterCount: value ? count + 1 : count - 1 }
          }
          return newForm
        }
        default:
          newForm = { ...prevForm, [key]: value, totalFilterCount: value ? prevForm.totalFilterCount + 1 : prevForm.totalFilterCount - 1 }
          break
      }
      return newForm
    })
    switch (filterName) {
      case 'SortBy':
        requestParams.SortBy = filterType
        break
      default:
        if (!value) {
          const index = requestParams[filterName].indexOf(filterType)
          index > -1 && requestParams[filterName].splice(index, 1)
        } else
          requestParams[filterName].push(filterType)
        break
    }
  }, [])

  const renderFirstFilterSection = () => (
    <View style={styles.CheckboxFilterContainer}>
      {sortByValues.map((el, i) => (
        <View key={i} style={styles.SelectionContainer}>
          <CheckBox
            title={el.label}
            textStyle={styles.SelectionTitle}
            checkedIcon={<Icon name={'radio-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
            uncheckedIcon={<Icon name={'radio-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
            checkedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
            uncheckedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
            checked={el.value === form.sortBy}
            containerStyle={styles.CheckBoxContainerStyle}
            onPress={() => updateValue('SortBy', el.value, null, el.filterType)}
          />
        </View>
      ))}
    </View>
  )

  const renderSecondFilterSection = () => (
    <View style={styles.CheckboxFilterContainer}>
      {formatFilterValues.map((item) => {
        const isSelected = form[item.key]

        return (
          <CustomTouchableOpacity
            key={item.key}
            activeOpacity={1}
            style={styles.SelectionContainer}
            onPress={() => updateValue('Format', !isSelected, item.key, item.filterType)}
          >
            <CheckBox
              checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              checked={isSelected}
              onPress={() => updateValue('Format', !isSelected, item.key, item.filterType)}
              containerStyle={styles.CheckBoxContainerStyle}
              title={item.title}
              fontFamily={fonts.regular}
              textStyle={StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])}
            />
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )

  const renderThirdFilterSection = () => (
    <View style={styles.CheckboxFilterContainer}>
      {gameTypeFilterValues.map(({ title, key, filterType }, index) => {
        const isSelected = form[key]

        return (
          <CustomTouchableOpacity
            key={index}
            activeOpacity={1}
            style={styles.SelectionContainer}
            onPress={() => updateValue('GameType', !isSelected, key, filterType)}
          >
            <CheckBox
              checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              checked={isSelected}
              onPress={() => updateValue('GameType', !isSelected, key, filterType)}
              containerStyle={styles.CheckBoxContainerStyle}
              title={title}
              textStyle={StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])}
            />
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )

  const getRightComponent = () => (
    <CustomTouchableOpacity onPress={onClear}>
      <CustomText style={styles.ClearAllButton}>Clear All</CustomText>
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

  const renderFourthFilterSection = () => (
    <View style={styles.CheckboxFilterContainer}>
      {categoryFilterValues.map((item, index) => {
        const isSelected = form[item.key]

        return (
          <CustomTouchableOpacity
            key={index}
            activeOpacity={1}
            style={styles.SelectionContainer}
            onPress={() => updateValue('Category', !isSelected, item.key, item.filterType)}
          >
            <CheckBox
              checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              checked={isSelected}
              onPress={() => updateValue('Category', !isSelected, item.key, item.filterType)}
              containerStyle={styles.CheckBoxContainerStyle}
              title={item.title}
              textStyle={StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])}
            />
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )

  const renderFifthFilterSection = () => (
    <View style={styles.CheckboxFilterContainer}>
      {buyInFilterValues.map(({ title, key, filterType }, index) => {
        const isSelected = form[key]
        return (
          <CustomTouchableOpacity
            key={index}
            activeOpacity={1}
            style={styles.SelectionContainer}
            onPress={() => updateValue('BuyIn', !isSelected, key, filterType)}
          >
            <CheckBox
              checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              checked={isSelected}
              onPress={() => updateValue('BuyIn', !isSelected, key, filterType)}
              containerStyle={styles.CheckBoxContainerStyle}
              title={title}
              textStyle={StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])}
            />
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )

  const sections = [
    {
      render: renderFirstFilterSection,
      modelKey: 'SortBy',
      options: []
    },
    {
      render: renderSecondFilterSection,
      modelKey: 'Format',
      options: formatFilterValues
    },
    {
      render: renderThirdFilterSection,
      modelKey: 'GameType',
      options: gameTypeFilterValues
    },
    {
      render: renderFourthFilterSection,
      modelKey: 'Category',
      options: categoryFilterValues
    },
    {
      render: renderFifthFilterSection,
      modelKey: 'BuyIn',
      options: buyInFilterValues
    }
  ]

  const renderFilter = () => {
    if (sections[currentSection]) {
      return sections[currentSection].render()
    }

    return <View />
  }
  return (
    <SwipeModal
      tag={'TourneyFilterModal'}
      isVisible={isVisible}
      onBackdropPress={onModalClose}
      onModalHide={onModalClose}
      showHeader={false}
      containerStyle={styles.Container}
    >
      <View style={styles.ModalContainer}>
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
                        outputRange: [0, MENU_ITEM_HEIGHT]
                      })
                    }
                  ]
                }
              ]}
            />
            {filterOptions.map((title, index) => {
              const isCurrentSection = currentSection === index
              const { options } = sections[index]
              const numSelectedFilters = getNumSelectedFilters(options, form)

              return (
                <CustomTouchableOpacity
                  key={index}
                  onPress={() => {
                    setCurrentSection(index)

                    Animated.timing(animCurrentSection, {
                      toValue: index,
                      duration: 200,
                      easing: Easing.inOut(Easing.circle),
                      useNativeDriver: true
                    }).start()
                  }}
                  activeOpacity={1}
                  style={styles.Filter}
                >
                  <CustomAnimatedText
                    style={[
                      styles.FilterTitle,
                      {
                        color: isCurrentSection ? (colors.inverseBlackWhiteColor) : (isDark ? colors.palette.greyA2 : colors.palette.grey70)
                      }
                    ]}
                  >
                    {title}
                  </CustomAnimatedText>

                  <CustomAnimatedText style={styles.SelectedFilterValue}>
                    {index === 0 && form.sortBy}
                    {numSelectedFilters ? `${numSelectedFilters} Selected` : ''}
                  </CustomAnimatedText>
                </CustomTouchableOpacity>
              )
            })}
          </Animated.View>
          <View style={styles.FilterOptionsTab}>{renderFilter()}</View>
        </View>
        <View style={styles.ModalButtonContainer}>
          <View style={styles.ApplyButton}>
            <CustomTouchableOpacity style={styles.ApplyChangesButtonContainer} onPress={onSubmit}>
              <CustomText style={styles.ApplyFilter}>Apply</CustomText>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
})
