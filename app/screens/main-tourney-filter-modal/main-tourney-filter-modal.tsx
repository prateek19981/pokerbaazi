import React, { useState, FunctionComponent, useRef, useCallback } from 'react'
import { Animated, Easing, Text, TouchableOpacity, View, TouchableWithoutFeedback } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CheckBox, Header } from 'react-native-elements'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import cloneDeep from 'lodash/cloneDeep'
import toLower from 'lodash/toLower'

import { RangeSlider, ScreenHeader } from '../../components'
import { colors } from '../../theme'
import { useStores } from '../../models'
import { Device, getMoneyValue } from "../../utils"

import { styles, MENU_ITEM_HEIGHT } from './main-tourney-filter-modal.styles'
import { MainTourneyFilterModalProps } from './main-tourney-filter-modal.props'
import {
  _formatFilterValues,
  _gameTypeFilterValues,
  _categoryFilterValues,
  _filterOptions,
  _sortByValues,
} from './main-tourney-filter-modal.presets'

import CheckboxFilled from './assets/checkbox-filled.svg'
import CrossIcon from './assets/cross-icon.svg'

const DEFAULT_MIN_BUY_RANGE = 0
const DEFAULT_MAX_BUY_RANGE = 300

export const MainTourneyFilterModal: FunctionComponent<MainTourneyFilterModalProps> = observer(
  props => {
    const {
      formatFilterValues = _formatFilterValues,
      gameTypeFilterValues = _gameTypeFilterValues,
      sortByValues = _sortByValues,
      filterOptions = _filterOptions,
      categoryFilterValues = _categoryFilterValues,
    } = props

    const navigation = useNavigation()
    const store = useStores()

    const filter = store.TourneyStore.tourney.filterDetails
    const applyFilter = store.TourneyStore.tourney.filterDetails.applyFilter
    const resetFilter = store.TourneyStore.tourney.filterDetails.resetFilter

    const animCurrentSection = useRef(new Animated.Value(0)).current
    const [form, setForm] = useState(cloneDeep(filter))
    const sliderMinVal = filter.buyIn.minBuyIn
    const [currentSection, setCurrentSection] = useState(0)

    const onSubmit = () => {
      applyFilter(form)
      navigation.goBack()
    }

    const onClear = () => {
      resetFilter()
      navigation.goBack()
    }

    const getNumSelectedFilters = (modelKey) => {
      if (modelKey === 'sortBy' || modelKey === 'buyIn') {
        return 0
      }

      const { counter, ...filter } = form[modelKey]

      delete filter.counter

      return Object.values(filter).reduce((prev, c) => (prev as number + (c ? 1 : 0)), 0)
    }

    const updateValue = useCallback((filterName, value, key = null) => {
      setForm((prevForm) => {
        let newForm = {}

        switch (filterName) {
          case 'sortBy':
            newForm = {
              ...prevForm,
              sortBy: value
            }
            break
          case 'format':
            if (key === 'all') {
              const formatValues = prevForm[filterName]
              Object.keys(formatValues).forEach((key) => {
                if (key !== 'counter') formatValues[key] = value
              })
              newForm = {
                ...prevForm,
                format: formatValues,
              }
            } else {
              const allKey = 'all'
              newForm = {
                ...prevForm,
                [filterName]: {
                  ...prevForm[filterName],
                  [key]: value,
                  'all': false,
                }
              }
            }
            break
          case 'buyIn':
            newForm = {
              ...prevForm,
              buyIn: {
                ...prevForm.buyIn,
                minBuyIn: value.minimum,
                maxBuyIn: value.maximum,
              }
            }
            break
          default:
            newForm = {
              ...prevForm,
              [filterName]: {
                ...prevForm[filterName],
                [key]: value
              }
            }
            break
        }
        return newForm
      })
    }, [])

    const onSelectedRangeChange = useCallback((value) => {
      updateValue('buyIn', value)
    }, [])

    const renderFirstFilterSection = () => {
      return (
        <View style={styles.RadioGroupContainer}>
          {sortByValues.map((el, i) => {
            return (
              <View
                key={i}
                style={styles.SelectionContainer}
              >
                <CheckBox
                  title={el.label}
                  checkedIcon='dot-circle-o'
                  uncheckedIcon='circle-o'
                  checkedColor={colors.palette.blue04}
                  uncheckedColor={colors.palette.blue04}
                  checked={el.value === form.sortBy}
                  containerStyle={styles.CheckBoxContainerStyle}
                  onPress={() => updateValue('sortBy', el.value)}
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
          {formatFilterValues.map((item, index) => {
            const isSelected = form.format[item.key]

            return (
              <TouchableOpacity
                key={item.key}
                activeOpacity={1}
                style={styles.FormatSelectionContainer}
                onPress={() => updateValue('format', !isSelected, item.key)}
              >
                <CheckBox
                  checkedIcon={<CheckboxFilled width={15} height={15}/>}
                  uncheckedIcon={<View style={styles.UnCheckedIcon}/>}
                  checked={isSelected}
                  onPress={() => updateValue('format', !isSelected, item.key)}
                />
                <Text
                  suppressHighlighting={true}
                  style={[
                    styles.SelectionTitle,
                    !isSelected && styles.RadioButtonTitleSelected,
                  ]}
                >
                  {item.title}
                </Text>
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
            const key = toLower(title)
            const isSelected = form.gameType[key]

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={1}
                style={styles.SelectionContainer}
                onPress={() => updateValue('gameType', !isSelected, key)}
              >
                <CheckBox
                  checkedIcon={<CheckboxFilled width={15} height={15}/>}
                  uncheckedIcon={<View style={styles.UnCheckedIcon}/>}
                  checked={isSelected}
                  onPress={() => updateValue('gameType', !isSelected, key)}
                />
                <Text
                  suppressHighlighting={true}
                  style={[
                    styles.SelectionTitle,
                    !isSelected && styles.RadioButtonTitleSelected,
                  ]}
                >
                  {title}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>
      )
    }

    const renderForthFilterSection = () => {
      const minBuyIn = form.buyIn ? form.buyIn.minBuyIn : DEFAULT_MIN_BUY_RANGE
      const maxBuyIn = form.buyIn ? form.buyIn.maxBuyIn : DEFAULT_MAX_BUY_RANGE
      return (
        <View style={styles.BuyInFilterContainer}>
          <View style={styles.BuyInValuesContainer}>
            <Text style={styles.BuyInTitle}>Buy In</Text>
            <Text style={styles.BuyInRange}>
              {getMoneyValue(form.buyIn.minBuyIn, 0)} - {getMoneyValue(form.buyIn.maxBuyIn, 0)}
            </Text>
          </View>
          <View style={styles.SliderContainer}>
            <View style={styles.SliderContentContainer}>
              <Text style={styles.BuyInLabel}>Max BuyIn</Text>
              <RangeSlider
                horizontal={false}
                type={'range'}
                sliderMin={filter.buyIn.minBuyIn || DEFAULT_MIN_BUY_RANGE}
                sliderMax={filter.buyIn.maxBuyIn || DEFAULT_MAX_BUY_RANGE}
                step={1000}
                valueMin={minBuyIn}
                valueMax={maxBuyIn}
                handleSize={20}
                barWidth={10}
                snapping={true}
                containerStyle={styles.Slider}
                onSelectedRangeChange={onSelectedRangeChange}
              />
              <Text style={styles.BuyInLabel}> Min BuyIn</Text>
            </View>
          </View>
          <View style={styles.EmptyContainer}/>
        </View>
      )
    }

    const getLeftComponent = () => (
      <TouchableOpacity
        style={styles.ItemLeftHeaderContainer}
        onPress={() => navigation.goBack()}
      >
        <CrossIcon />
      </TouchableOpacity>
    )

    const getRightComponent = () => (
      <TouchableOpacity
        style={styles.ItemRightHeaderContainer}
        onPress={onClear}
      >
        <Text style={styles.ClearAllButton}>Clear All</Text>
      </TouchableOpacity>
    )

    const getCenterComponent = () => (
      <View style={styles.ItemCenterHeaderContainer}>
        <Text style={styles.TitleText}>Filters</Text>
      </View>
    )

    const renderFifthFilterSection = () => {
      return (
        <View style={styles.CheckboxFilterContainer}>
          {categoryFilterValues.map((item, index) => {
            const isSelected = form.category[item.key]

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={1}
                style={styles.SelectionContainer}
                onPress={() => updateValue('category', !isSelected, item.key)}
              >
                <CheckBox
                  checkedIcon={<CheckboxFilled width={15} height={15}/>}
                  uncheckedIcon={<View style={styles.UnCheckedIcon}/>}
                  checked={isSelected}
                  onPress={() => updateValue('category', !isSelected, item.key)}
                />
                <Text
                  suppressHighlighting={true}
                  style={[
                    styles.SelectionTitle,
                    !isSelected && styles.RadioButtonTitleSelected,
                  ]}
                >
                  {item.title}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>
      )
    }

    const sections = [{
      render: renderFirstFilterSection,
      modelKey: 'sortBy',
    }, {
      render: renderSecondFilterSection,
      modelKey: 'format',
    }, {
      render: renderThirdFilterSection,
      modelKey: 'gameType',
    }, {
      render: renderForthFilterSection,
      modelKey: 'buyIn',
    }, {
      render: renderFifthFilterSection,
      modelKey: 'category',
    }]

    const renderFilter = () => {
      if (sections[currentSection]) {
        return sections[currentSection].render()
      }

      return (<View/>)
    }
    return (
      <SafeAreaView style={styles.ModalStyle} edges={Device.isIOS ? ['bottom'] : []}>
        <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
          <View style={{ flex: 1 }} />
        </TouchableWithoutFeedback>
        <View style={styles.CloseButtonContainer}>
          <View style={styles.CloseHandleContainer} />
        </View>
        <View style={styles.ModalContainer}>
          <ScreenHeader
            leftComponent={getLeftComponent()}
            centerComponent={getCenterComponent()}
            rightComponent={getRightComponent()}
          />
          <View style={styles.FilterCategory}>
            <Animated.View style={styles.FilterOptions}>
              <Animated.View
                style={[
                  styles.FilterCategoryIndicator,
                  {
                    transform: [{
                      translateY: animCurrentSection.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, MENU_ITEM_HEIGHT],
                      })
                    }]
                  }
                ]}
              />
              {filterOptions.map((title, index) => {
                const isCurrentSection = currentSection === index
                const { modelKey } = sections[index]
                const numSelectedFilters = getNumSelectedFilters(modelKey)
                const minBuyIn = getMoneyValue(form.buyIn.minBuyIn, 0)
                const maxBuyIn = getMoneyValue(form.buyIn.maxBuyIn, 0)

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

                    <Animated.Text
                      style={styles.SelectedFilterValue}
                    >
                      {index === 0 && form.sortBy}
                      {(index === 1 || index === 2 || index === 4) && numSelectedFilters ? `${numSelectedFilters} Selected` : ''}
                      {index === 3 && minBuyIn + ' - ' + maxBuyIn}
                    </Animated.Text>
                  </TouchableOpacity>
                )
              })}
            </Animated.View>
            <View style={styles.FilterOptionsTab}>{renderFilter()}</View>
          </View>
          <View style={styles.ModalButtonContainer}>
            <View style={styles.ApplyButton}>
              <TouchableOpacity
                style={styles.ApplyChangesButtonContainer}
                onPress={onSubmit}
              >
                <Text style={styles.ApplyFilter}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    )
  },
)
