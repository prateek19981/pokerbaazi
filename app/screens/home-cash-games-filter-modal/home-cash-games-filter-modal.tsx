import React, { FunctionComponent, useCallback, useRef, useState } from 'react'
import { Animated, Easing, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CheckBox, Header } from 'react-native-elements'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import cloneDeep from 'lodash/cloneDeep'
// import toLower from 'lodash/toLower'

import { RangeSlider } from '../../components/range-slider/range-slider'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

import { MENU_ITEM_HEIGHT, styles } from './home-cash-games-filter-modal.styles'
import { HomeCashGamesFilterModalProps } from './home-cash-games-filter-modal.props'
import { Device, convertNumberToCommasKLC } from '@utils'

const _blindsFilterValues = ['Low', 'Mid', 'High']
const _gameTypeFilterValues = ['Texas', 'PLO']
const _sortByValues = [
  { label: 'Players: Low to High', value: 0 },
  { label: 'Players: High to Low', value: 1 },
  { label: 'Stakes: Low to High', value: 2 },
  { label: 'Stakes: High to Low', value: 3 },
]
const _filterOptions = [
  'Sort By',
  'Blinds',
  'Game Type',
  // 'Buy In', // PB-1469
]

export const HomeCashGamesFilterModal: FunctionComponent<HomeCashGamesFilterModalProps> = observer(props => {
  const {
    blindsFilterValues = _blindsFilterValues,
    gameTypeFilterValues = _gameTypeFilterValues,
    sortByValues = _sortByValues,
    filterOptions = _filterOptions,
  } = props

  const navigation = useNavigation()
  const store = useStores()

  const filter = store.HomeCashGamesGroups.filterDetails
  const applyFilter = store.HomeCashGamesGroups.filterDetails.applyFilter
  const resetFilter = store.HomeCashGamesGroups.filterDetails.resetFilter

  const animCurrentSection = useRef(new Animated.Value(0)).current
  const [form, setForm] = useState(cloneDeep(filter))
  const [currentSection, setCurrentSection] = useState(0)

  const onSubmit = () => {
    applyFilter(form)
    navigation.goBack()
  }

  const onClear = () => {
    resetFilter()
    navigation.goBack()
  }

  const getNumSelectedFilters = modelKey => {
    if (modelKey === 'sortBy' || modelKey === 'buyIn') {
      return 0
    }

    const { counter, ...filter } = form[modelKey]

    delete filter.counter

    return Object.values(filter).reduce((prev, c) => (prev as number) + (c ? 1 : 0), 0)
  }

  const updateValue = useCallback((filterName, value, key = null) => {
    // @ts-ignore
    setForm(prevForm => {
      let newForm = {}

      switch (filterName) {
        case 'sortBy':
          newForm = {
            ...prevForm,
            sortBy: value,
          }
          break
        case 'buyInRange':
          newForm = {
            ...prevForm,
            buyInRange: {
              ...prevForm.buyInRange,
              minBuyIn: value.minimum,
              maxBuyIn: value.maximum,
            },
          }
          break
        default:
          newForm = {
            ...prevForm,
            [filterName]: {
              ...prevForm[filterName],
              [key]: value,
            },
          }
          break
      }
      return newForm
    })
  }, [])

  const onSelectedRangeChange = useCallback(
    value => {
      updateValue('buyInRange', value)
    },
    [updateValue],
  )

  const renderFirstFilterSection = () => {
    return (
      <View style={styles.RadioGroupContainer}>
        {sortByValues.map((el, i) => {
          return (
            <View key={i} style={styles.SelectionContainer}>
              <CheckBox
                title={el.label}
                textStyle={styles.SelectionTitle}
                checkedIcon={<Icon name={'radio-checked'} size={20} color={colors.palette.blue04} />}
                uncheckedIcon={<Icon name={'radio-unchecked'} size={20} color={colors.palette.blue04} />}
                checkedColor={colors.palette.blue04}
                uncheckedColor={colors.palette.blue04}
                checked={el.label === form.sortBy}
                containerStyle={styles.CheckBoxContainerStyle}
                onPress={() => updateValue('sortBy', el.label)}
              />
            </View>
          )
        })}
      </View>
    )
  }

  const renderSecondFilterSection = () => {
    return (
      <View style={styles.CheckboxFilterContainer}>
        {blindsFilterValues.map((title, index) => {
          const key = title.toLowerCase()
          const isSelected = form.blinds[key]
          const textStyle = StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])
          return (
            <TouchableOpacity
              key={title}
              activeOpacity={1}
              style={styles.SelectionContainer}
              onPress={() => updateValue('blinds', !isSelected, key)}
            >
              <CheckBox
                checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.blue04} />}
                uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.blue04} />}
                checked={isSelected}
                onPress={() => updateValue('blinds', !isSelected, key)}
                containerStyle={styles.CheckBoxContainerStyle}
                title={title}
                textStyle={textStyle}
              />
            </TouchableOpacity>
          )
        })}
      </View>
    )
  }

  const renderThirdFilterSection = () => {
    return (
      <View style={styles.CheckboxFilterContainer}>
        {gameTypeFilterValues.map((title, index) => {
          const key = title.toLowerCase()
          const isSelected = form.gameType[key]
          const textStyle = StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])
          return (
            <TouchableOpacity
              key={index}
              activeOpacity={1}
              style={styles.SelectionContainer}
              onPress={() => updateValue('gameType', !isSelected, key)}
            >
              <CheckBox
                checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.blue04} />}
                uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.blue04} />}
                checked={isSelected}
                onPress={() => updateValue('gameType', !isSelected, key)}
                containerStyle={styles.CheckBoxContainerStyle}
                title={title}
                textStyle={textStyle}
              />
            </TouchableOpacity>
          )
        })}
      </View>
    )
  }

  const renderForthFilterSection = () => {
    return (
      <View style={styles.BuyInFilterContainer}>
        <View style={styles.BuyInValuesContainer}>
          <Text style={styles.BuyInTitle}>Buy In</Text>
          <Text style={styles.BuyInRange}>
            {convertNumberToCommasKLC(form.buyInRange.minBuyIn, true, false, true)} - {convertNumberToCommasKLC(form.buyInRange.maxBuyIn, true, false, true)}
          </Text>
        </View>
        <View style={styles.SliderContainer}>
          <View style={styles.SliderContentContainer}>
            <Text style={styles.BuyInLabel}>Min BuyIn</Text>
            <RangeSlider
              horizontal={false}
              type={'range'}
              sliderMin={filter.buyInRange.minBuyIn}
              sliderMax={filter.buyInRange.maxBuyIn}
              valueMin={form.buyInRange.minBuyIn}
              valueMax={form.buyInRange.maxBuyIn}
              handleSize={20}
              barWidth={10}
              containerStyle={styles.Slider}
              onSelectedRangeChange={onSelectedRangeChange}
              debounceDelay={0}
            />
            <Text style={styles.BuyInLabel}>Max BuyIn</Text>
          </View>
        </View>
        <View style={styles.EmptyContainer} />
      </View>
    )
  }

  const sections = [
    {
      render: renderFirstFilterSection,
      modelKey: 'sortBy',
    },
    {
      render: renderSecondFilterSection,
      modelKey: 'blinds',
    },
    {
      render: renderThirdFilterSection,
      modelKey: 'gameType',
    },
    {
      render: renderForthFilterSection,
      modelKey: 'buyIn',
    },
  ]

  const renderFilter = () => {
    if (sections[currentSection]) {
      return sections[currentSection].render()
    }

    return <View />
  }

  const getLeftComponent = () => (
    <TouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </TouchableOpacity>
  )

  const getRightComponent = () => (
    <TouchableOpacity style={styles.ItemRightHeaderContainer} onPress={onClear}>
      <Text style={styles.ClearAllButton}>Clear All</Text>
    </TouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText}>Filters</Text>
    </View>
  )

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
        <View style={{ flex: 1 }} />
      </TouchableWithoutFeedback>
      <View style={styles.CloseButtonContainer}>
        <View style={styles.CloseHandleContainer} />
      </View>
      <View style={styles.ContentContainer}>
        <Header
          leftComponent={getLeftComponent()}
          centerComponent={getCenterComponent()}
          rightComponent={getRightComponent()}
          containerStyle={{
            backgroundColor: colors.palette.blue04,
          }}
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
              const { modelKey } = sections[index]
              const numSelectedFilters = getNumSelectedFilters(modelKey)

              return (
                <TouchableOpacity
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
                  <Animated.Text
                    style={[
                      styles.FilterTitle,
                      {
                        color: isCurrentSection ? colors.palette.black24 : colors.palette.grey70,
                      },
                    ]}
                  >
                    {title}
                  </Animated.Text>

                  <Animated.Text style={styles.SelectedFilterValue}>
                    {index === 0 && form.sortBy}
                    {(index === 1 || index === 2) && numSelectedFilters ? `${numSelectedFilters} Selected` : ''}
                    {index === 3 &&
                    convertNumberToCommasKLC(form.buyInRange.minBuyIn, true, false, true) + ' - ' + convertNumberToCommasKLC(form.buyInRange.maxBuyIn, true, false, true)}
                  </Animated.Text>
                </TouchableOpacity>
              )
            })}
          </Animated.View>
          <View style={styles.FilterOptionsTab}>{renderFilter()}</View>
        </View>
        <View style={styles.ModalButtonContainer}>
          <View style={styles.ApplyButton}>
            <TouchableOpacity style={styles.ApplyChangesButtonContainer} onPress={onSubmit}>
              <Text style={styles.ApplyFilter}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  )
})
