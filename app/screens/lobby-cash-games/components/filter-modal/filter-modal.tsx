import * as React from 'react'
import { useRef, useState } from 'react'
import { Animated, Easing, Text, TouchableOpacity, View } from 'react-native'
import { useObserver } from 'mobx-react-lite'
import { CheckBox, Slider } from 'react-native-elements'

import { filterModalStyles as styles } from './filter-modal.styles'
import { FilterModalProps } from './filter-modal-props'
import RadioForm, { RadioButtonInput } from 'react-native-simple-radio-button'
import CheckboxFilled from './assets/checkbox-filled.svg'
// import CheckBox from 'react-native-check-box'
// import RangeSlider from 'rn-range-slider'
import { colors } from '../../../../theme'

export const FilterModal: React.FunctionComponent<FilterModalProps> = React.memo(
  props => {
    const {
      blindsFilterValues,
      gameTypeFilterValues,
      sortByValues,
      filterOptions,
      toggleModal,
    } = props

    const _ranger = useRef(null)
    const [animView, setAnimView] = useState(new Animated.Value(0))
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
          <RadioForm animation={false} accessible={false}>
            {sortByValues.map((obj, i) => {
              return (
                <TouchableOpacity
                  key={i}
                  style={styles.SelectionContainer}
                  activeOpacity={1}
                  onPress={() => console.warn('selectSortBy')}
                >
                  <RadioButtonInput
                    pointerEvents={'none'}
                    accessible={false}
                    obj={obj}
                    index={i}
                    isSelected={true}
                    borderWidth={1}
                    buttonSize={10}
                    buttonOuterSize={16}
                    buttonInnerColor={colors.palette.blue04}
                    buttonOuterColor={colors.palette.blue04}
                    onPress={() => console.warn('selectSortBy')}
                  />
                  <Text
                    suppressHighlighting={true}
                    onPress={() => console.warn('selectSortBy')}
                    style={[
                      styles.SelectionTitle,
                      styles.RadioButtonTitleSelected, // TODO: add is selected
                    ]}
                  >
                    {obj.label}
                  </Text>
                </TouchableOpacity>
              )
            })}
          </RadioForm>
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
                  key={index}
                  checked={true}
                  checkedIcon={<CheckboxFilled width={15} height={15}/>}
                  uncheckedIcon={<View style={styles.UnCheckedIcon}/>}
                  onPress={() => console.warn('buttons[1].check[0]')}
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
                  key={index}
                  checked={true}
                  checkedIcon={<CheckboxFilled width={15} height={15}/>}
                  uncheckedIcon={<View style={styles.UnCheckedIcon}/>}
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
            <View style={styles.BuyInLabelContainer}>
              <Text style={styles.BuyInLabel}>Min BuyIn</Text>
              <Text style={styles.BuyInLabel}> Max BuyIn</Text>
            </View>
            <View style={styles.SliderContentContainer}>
              <Slider
                ref={_ranger}
                // style={styles.RangeSlider}
                minimumValue={10}
                maximumValue={50}

                rangeEnabled={true}
                lineWidth={2}
                min={10}
                max={50}
                thumbRadius={13}
                thumbBorderWidth={0}
                thumbColor={colors.palette.blue01}
                step={1}
                selectionColor={colors.palette.blue01}
                blankColor={colors.palette.greyFE}
                // vertical={true}
                onValueChanged={(low, high) => {
                  setMinBuyIn(low)
                  setMaxBuyIn(high)
                }}
              />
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
            onPress={() => toggleModal(false)}
          />
        </View>
        <View style={styles.ModalContainer}>
          <TouchableOpacity
            style={styles.SortAndFilter}
            onPress={() => toggleModal(false)}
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
                onPress={() => toggleModal(false)}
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
