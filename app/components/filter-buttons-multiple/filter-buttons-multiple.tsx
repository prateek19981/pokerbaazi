import React, { memo, useRef } from 'react'
import { Animated, TouchableOpacity, View, ScrollView } from 'react-native'

import { colors } from '@theme'

import { FilterButtonsMultipleProps } from './filter-buttons-multiple.props'
import { styles } from './filter-button-multiple.styles'

const ANIMATION_DURATION = 150

export const FilterButtonsMultiple: React.FunctionComponent<FilterButtonsMultipleProps> = memo((props) => {
  const { filters = [], setDataFilter, style } = props
  const buttons = filters.map(el => new Animated.Value(el.name === 'all' ? 1 : 0))
  const filterRef = useRef({ filter: ['all'] }).current

  return (
    <View style={styles.ScrollViewContainer}>
      <ScrollView style={style} horizontal={true} overScrollMode={'always'} showsHorizontalScrollIndicator={false}>
        <View style={styles.spacing}/>
        {filters.map((el, index) => {
          const titleColor = buttons[index].interpolate({
            inputRange: [0, 1],
            outputRange: [colors.palette.white86, colors.palette.blue0A],
          })
          const borderColor = buttons[index].interpolate({
            inputRange: [0, 1],
            outputRange: [
              colors.palette.greyCAC,
              colors.palette.blue04,
            ],
          })

          const handleFilterButtonPress = index => {
            const animations = []
            const allFilterIndex = filterRef.filter.findIndex(el => el === 'all')
            let selectedFilterIndex = filterRef.filter.findIndex(el => el === filters[index].name)
            if (allFilterIndex >= 0 && filters[index].name === 'all') return
            if (allFilterIndex >= 0 || filters[index].name !== 'all') {
              if (allFilterIndex >= 0) {
                animations.push(Animated.timing(buttons[allFilterIndex], {
                  duration: ANIMATION_DURATION,
                  useNativeDriver: false,
                  toValue: 0,
                }))
              }
              if (selectedFilterIndex === -1) {
                selectedFilterIndex = filters.findIndex(el => el.name === filters[index].name)
                animations.push(Animated.timing(buttons[selectedFilterIndex], {
                  duration: ANIMATION_DURATION,
                  useNativeDriver: false,
                  toValue: 1,
                }))
              } else {
                selectedFilterIndex = filters.findIndex(el => el.name === filterRef.filter[selectedFilterIndex])
                animations.push(Animated.timing(buttons[selectedFilterIndex], {
                  duration: ANIMATION_DURATION,
                  useNativeDriver: false,
                  toValue: 0,
                }))
              }
            } else if (allFilterIndex === -1 && filters[index].name === 'all') {
              animations.push(Animated.timing(buttons[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: 1,
              }))
              filterRef.filter.forEach(filterName => {
                animations.push(Animated.timing(buttons[filters.findIndex(filter => filter.name === filterName)], {
                  duration: ANIMATION_DURATION,
                  useNativeDriver: false,
                  toValue: 0,
                }))
              })
            }

            if (filters[index].name === 'all') {
              filterRef.filter.splice(0, filterRef.filter.length, filters[index].name)
            } else {
              let addItem = ''
              let removeFilterIndex = -1
              if (allFilterIndex >= 0) {
                removeFilterIndex = allFilterIndex
                addItem = filters[index].name
              } else {
                const selectedFilterIndex = filterRef.filter.findIndex(el => el === filters[index].name)
                if (selectedFilterIndex === -1) {
                  addItem = filters[index].name
                } else {
                  removeFilterIndex = selectedFilterIndex
                }
              }
              if (addItem) {
                filterRef.filter.splice(removeFilterIndex, removeFilterIndex !== -1 ? 1 : 0, addItem)
              } else {
                filterRef.filter.splice(removeFilterIndex, removeFilterIndex !== -1 ? 1 : 0)
              }
              if (filterRef.filter.length === 0) {
                filterRef.filter.push('all')
                animations.push(Animated.timing(buttons[0], {
                  duration: ANIMATION_DURATION,
                  useNativeDriver: false,
                  toValue: 1,
                }))
              }
            }
            Animated.parallel(animations).start(() => {
              setDataFilter(filterRef.filter)
            })
          }

          return (
            <TouchableOpacity
              key={'button-' + index}
              style={styles.ButtonContainer}
              activeOpacity={0.75}
              onPress={() => handleFilterButtonPress(index)}
            >
              <Animated.View style={styles.ButtonBackground}>
                <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                  <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>{el.title}</Animated.Text>
                </Animated.View>
              </Animated.View>
            </TouchableOpacity>
          )
        })}
      </ScrollView>
    </View>

  )
})
