import React, { useState, memo, FunctionComponent } from 'react'
import { Animated, Easing, Text, TouchableOpacity, View } from 'react-native'
import { useObserver } from 'mobx-react-lite'
import { CheckBox } from 'react-native-elements'
import { useNavigation } from '@react-navigation/native'

import { RangeSlider } from '../../../../../app/components'
import { colors } from '../../../../../app/theme'

import { filterModalStyles as styles } from './lobby-cash-games-filter-modal.styles'
import { LobbyCashGamesFilterModalProps } from './lobby-cash-games-filter-modal.props'
import CheckboxFilled from './assets/checkbox-filled.svg'

const _blindsFilterValues = ['Low', 'Mid', 'High']
// const _buyInFilterValues = ['Low', 'Mid', 'High']
const _gameTypeFilterValues = ['Texas', 'PLO']
const _sortByValues = [
  { label: 'Players: Low to High', value: 0 },
  { label: 'Players: High to Low', value: 1 },
  { label: 'Stakes: Low to High', value: 2 },
  { label: 'Stakes: High to Low', value: 3 },
]
const _filterOptions = ['Sort By', 'Blinds', 'Game Type', 'Buy In']

export const LobbyCashGamesFilterModal: FunctionComponent<LobbyCashGamesFilterModalProps> = memo(
  props => {
    const {
      blindsFilterValues = _blindsFilterValues,
      gameTypeFilterValues = _gameTypeFilterValues,
      sortByValues = _sortByValues,
      filterOptions = _filterOptions,
    } = props

    const navigation = useNavigation()

    const [animView] = useState(new Animated.Value(0))
    const [sliderValue, setSliderValue] = useState(1)
    const [sliderRangeValue, setSliderRangeValue] = useState({ maximum: 4, minimum: 2 })
    const buttons = filterOptions.map((val, index) => ({
      check: index === 0 ? useState(true) : useState(false),
      selectedFilter: useState(''),
      counterTranslateValue: useState(new Animated.Value(0)),
      filterTranslateValue: useState(new Animated.Value(0)),
      counterOpacityValue: useState(new Animated.Value(0)),
    }))
    const [minBuyIn, setMinBuyIn] = useState(10)
    const [maxBuyIn, setMaxBuyIn] = useState(50)
    let translateFilterCounter

    const renderFirstFilterSection = () => {
      return (
        <View style={styles.RadioGroupContainer}>
          {sortByValues.map((obj, i) => {
            return (
              <TouchableOpacity
                key={i}
                style={styles.SelectionContainer}
                activeOpacity={1}
                onPress={() => console.warn('selectSortBy')}
              >
                <CheckBox
                  title={obj.label}
                  checkedIcon='dot-circle-o'
                  uncheckedIcon='circle-o'
                  checkedColor={colors.palette.blue04}
                  uncheckedColor={colors.palette.blue04}
                  checked={false}
                  containerStyle={styles.CheckBoxContainerStyle}
                  onPress={() => console.warn('selectSortBy', i)}
                />
              </TouchableOpacity>
            )
          })}
        </View>
      )
    }

    const renderSecondFilterSection = () => {
      return (
        <View style={styles.CheckboxFilterContainer}>
          {blindsFilterValues.map((title, index) => {
            return (
              <TouchableOpacity
                key={index}
                activeOpacity={1}
                style={styles.SelectionContainer}
                onPress={() => console.warn('buttons[1].check[0]')}
              >
                <CheckBox
                  checkedIcon={<CheckboxFilled width={15} height={15}/>}
                  uncheckedIcon={<View style={styles.UnCheckedIcon}/>}
                  checked={true}
                  onPress={() => console.warn('buttons[2].check[0]')}
                />
                <Text
                  suppressHighlighting={true}
                  onPress={() => console.warn('buttons[1].check[0]')}
                  style={[
                    styles.SelectionTitle,
                    styles.RadioButtonTitleSelected, // TODO: add is selected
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
            return (
              <TouchableOpacity
                key={index}
                activeOpacity={1}
                style={styles.SelectionContainer}
                onPress={() => console.warn('buttons[2].check[0]')}
              >
                <CheckBox
                  checkedIcon={<CheckboxFilled width={15} height={15}/>}
                  uncheckedIcon={<View style={styles.UnCheckedIcon}/>}
                  checked={true}
                  onPress={() => console.warn('buttons[2].check[0]')}
                />
                <Text
                  suppressHighlighting={true}
                  onPress={() => console.warn('buttons[2].check[0]')}
                  style={[
                    styles.SelectionTitle,
                    styles.RadioButtonTitleSelected, // TODO: add is selected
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
              {minBuyIn}k - {maxBuyIn}k
            </Text>
          </View>
          <View style={styles.SliderContainer}>
            <View style={styles.SliderContentContainer}>
              <Text style={styles.BuyInLabel}>Min BuyIn</Text>
              <RangeSlider
                horizontal={false}
                type={'range'}
                sliderMin={0}
                sliderMax={5}
                step={1}
                value={sliderValue}
                valueMin={10}
                valueMax={50}
                handleSize={20}
                barWidth={10}
                snapping={true}
                containerStyle={styles.Slider}
                onValueChange={setSliderValue}
                onSelectedRangeChange={setSliderRangeValue}
              />
              <Text style={styles.BuyInLabel}> Max BuyIn</Text>
            </View>
          </View>
          <View style={styles.EmptyContainer}/>
        </View>
      )
    }

    const value = 48

    const renderFilter = () => {
      if (buttons[0].check[0]) {
        return renderFirstFilterSection()
      } else if (buttons[1].check[0]) {
        return renderSecondFilterSection()
      } else if (buttons[2].check[0]) {
        return renderThirdFilterSection()
      } else if (buttons[3].check[0]) {
        return renderForthFilterSection()
      }
      return (<View/>)
    }
    return useObserver(() => (
      <View style={styles.ModalStyle}>
        <View style={styles.CloseButtonContainer}>
          <TouchableOpacity
            style={styles.CloseHandleContainer}
            onPress={() => navigation.goBack()}
          />
        </View>
        <View style={styles.ModalContainer}>
          <TouchableOpacity
            style={styles.SortAndFilter}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.SortAndFilterTitle}>Sort and Filters</Text>
          </TouchableOpacity>

          <View style={styles.FilterCategory}>
            <Animated.View style={styles.FilterOptions}>
              <Animated.View
                style={[styles.FilterCategoryIndicator, { transform: [{ translateY: animView }] }]}
              />
              {filterOptions.map((val, index) => {
                const filterCountPosition = buttons[index].counterTranslateValue[0].interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 1],
                })
                const filterValuePosition = buttons[index].filterTranslateValue[0].interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 1],
                })
                translateFilterCounter = index => {
                  Animated.timing(buttons[index].counterTranslateValue[0], {
                    toValue: buttons[index].selectedFilter[0] === '0' ? 0 : 1,
                    duration: 300,
                    useNativeDriver: false,
                    easing: Easing.inOut(Easing.linear),
                  }).start()
                }

                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      for (let i = 0; i < filterOptions.length; i++) {
                        if (i === index) {
                          buttons[i].check[1](true)
                        } else {
                          buttons[i].check[1](false)
                        }
                      }

                      Animated.timing(animView, {
                        toValue: value * index,
                        duration: 200,
                        easing: Easing.inOut(Easing.linear),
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
                          color: buttons[index].check[0] ? colors.palette.black24 : colors.palette.grey70,
                          transform: [
                            {
                              translateY:
                                parseInt(buttons[index].selectedFilter[0]) <= 1 && index >= 1
                                  ? filterValuePosition
                                  : 0,
                            },
                          ],
                        },
                      ]}
                    >
                      {val}
                    </Animated.Text>

                    {buttons[index].selectedFilter[0] !== '0' && val !== 'Buy In' && (
                      <Animated.Text
                        style={[
                          styles.SelectedFilterValue,
                          {
                            transform: [
                              {
                                translateY:
                                  parseInt(buttons[index].selectedFilter[0]) <= 1 && index >= 1
                                    ? filterCountPosition
                                    : 0,
                              },
                            ],
                          },
                        ]}
                      >
                        {buttons[index].selectedFilter[0] !== '0' &&
                        buttons[index].selectedFilter[0]}{' '}
                        {buttons[index].selectedFilter[0] !== '0' && index !== 0
                          ? val === 'Buy In'
                            ? minBuyIn + '-' + maxBuyIn
                            : ' Selected'
                          : ''}
                      </Animated.Text>
                    )}
                    {val === 'Buy In' && (
                      <Animated.Text
                        style={[
                          styles.SelectedFilterValue,
                          {
                            transform: [
                              {
                                translateY:
                                  parseInt(buttons[index].selectedFilter[0]) <= 1 && index >= 1
                                    ? filterCountPosition
                                    : 0,
                              },
                            ],
                          },
                        ]}
                      >
                        {minBuyIn + 'k - ' + maxBuyIn + 'k'}
                      </Animated.Text>
                    )}
                  </TouchableOpacity>
                )
              })}
            </Animated.View>
            <View style={styles.FilterOptionsTab}>{renderFilter()}</View>
          </View>
          <View style={styles.ModalButtonContainer}>
            <View style={styles.FilterResetButton}>
              <TouchableOpacity
                onPress={() => console.warn('reset filter')}
              >
                <Text style={styles.ClearAllButton}>Clear All</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.ApplyButton}>
              <TouchableOpacity
                style={styles.ApplyChangesButtonContainer}
                onPress={() => navigation.goBack()}
              >
                <Text style={styles.ApplyFilter}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    ))
  },
)
