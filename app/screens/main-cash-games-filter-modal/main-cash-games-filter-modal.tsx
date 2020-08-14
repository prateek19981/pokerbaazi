import React, { useState, FunctionComponent, useRef, useCallback } from 'react'
import { Animated, Easing, Text, TouchableOpacity, View, TouchableWithoutFeedback } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CheckBox } from 'react-native-elements'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import cloneDeep from 'lodash/cloneDeep'
import toLower from 'lodash/toLower'

import { RangeSlider, ScreenHeader } from '../../components'
import { colors } from '../../theme'
import { useStores } from '../../models'

import { styles, MENU_ITEM_HEIGHT } from './main-cash-games-filter-modal.styles'
import { MainCashGamesFilterModalProps } from './main-cash-games-filter-modal.props'
import CheckboxFilled from './assets/checkbox-filled.svg'
import { Device, getMoneyValue } from "../../utils"
import CrossIcon from '@app/screens/main-tourney-filter-modal/assets/cross-icon.svg'

const _blindsFilterValues = ['Low', 'Mid', 'High']
const _gameTypeFilterValues = ['Texas', 'PLO']
const _sortByValues = [
  { label: 'Players: Low to High', value: 0 },
  { label: 'Players: High to Low', value: 1 },
  { label: 'Stakes: Low to High', value: 2 },
  { label: 'Stakes: High to Low', value: 3 },
]
const _filterOptions = ['Sort By', 'Blinds', 'Game Type', 'Buy In']

export const MainCashGamesFilterModal: FunctionComponent<MainCashGamesFilterModalProps> = observer(
  props => {
    const {
      blindsFilterValues = _blindsFilterValues,
      gameTypeFilterValues = _gameTypeFilterValues,
      sortByValues = _sortByValues,
      filterOptions = _filterOptions,
    } = props

    const navigation = useNavigation()
    const store = useStores()

    const filter = store.CashGameStore.groups.filterDetails
    const applyFilter = store.CashGameStore.groups.filterDetails.applyFilter
    const resetFilter = store.CashGameStore.groups.filterDetails.resetFilter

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

    const getNumSelectedFilters = (modelKey) => {
      if (modelKey === 'sortBy' || modelKey === 'buyIn') {
        return 0
      }

      const { counter, ...filter } = form[modelKey]

      delete filter.counter

      return Object.values(filter)
        .reduce((prev, c) => (prev as number + (c ? 1 : 0)), 0)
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
          case 'buyInRange':
            newForm = {
              ...prevForm,
              buyInRange: {
                ...prevForm.buyInRange,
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
      updateValue('buyInRange', value)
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
            const key = toLower(title)
            const isSelected = form.blinds[key]

            return (
              <TouchableOpacity
                key={title}
                activeOpacity={1}
                style={styles.SelectionContainer}
                onPress={() => updateValue('blinds', !isSelected, key)}
              >
                <CheckBox
                  checkedIcon={<CheckboxFilled width={15} height={15}/>}
                  uncheckedIcon={<View style={styles.UnCheckedIcon}/>}
                  checked={isSelected}
                  onPress={() => updateValue('blinds', !isSelected, key)}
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
      return (
        <View style={styles.BuyInFilterContainer}>
          <View style={styles.BuyInValuesContainer}>
            <Text style={styles.BuyInTitle}>Buy In</Text>
            <Text style={styles.BuyInRange}>
              {getMoneyValue(form.buyInRange.minBuyIn, 0)} - {getMoneyValue(form.buyInRange.maxBuyIn, 0)}
            </Text>
          </View>
          <View style={styles.SliderContainer}>
            <View style={styles.SliderContentContainer}>
              <Text style={styles.BuyInLabel}>Max BuyIn</Text>
              <RangeSlider
                horizontal={false}
                type={'range'}
                sliderMin={filter.buyInRange.minBuyIn}
                sliderMax={filter.buyInRange.maxBuyIn}
                step={1000}
                valueMin={form.buyInRange.minBuyIn}
                valueMax={form.buyInRange.maxBuyIn}
                handleSize={20}
                barWidth={10}
                snapping={true}
                containerStyle={styles.Slider}
                onSelectedRangeChange={onSelectedRangeChange}
              />
              <Text style={styles.BuyInLabel}>Min BuyIn</Text>
            </View>
          </View>
          <View style={styles.EmptyContainer}/>
        </View>
      )
    }

    const sections = [{
      render: renderFirstFilterSection,
      modelKey: 'sortBy',
    }, {
      render: renderSecondFilterSection,
      modelKey: 'blinds',
    }, {
      render: renderThirdFilterSection,
      modelKey: 'gameType',
    }, {
      render: renderForthFilterSection,
      modelKey: 'buyIn',
    }]

    const renderFilter = () => {
      if (sections[currentSection]) {
        return sections[currentSection].render()
      }

      return (<View/>)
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


    return (
      <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
        <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
          <View style={{ flex: 1 }} />
        </TouchableWithoutFeedback>
        <View style={styles.CloseButtonContainer}>
          <View style={styles.CloseHandleContainer} />
        </View>
        <View style={styles.ContentContainer}>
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
                      style={ styles.SelectedFilterValue }
                    >
                      {index === 0 && form.sortBy}
                      {(index === 1 || index === 2) && numSelectedFilters ? `${numSelectedFilters} Selected` : ''}
                      {index === 3 && getMoneyValue(form.buyInRange.minBuyIn, 0) + ' - ' + getMoneyValue(form.buyInRange.maxBuyIn, 0)}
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
