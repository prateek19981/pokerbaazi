import React, { FunctionComponent, useRef, useState, memo } from 'react'
import { Animated, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import styles from './filter-buttons.styles'
import { colors } from '../../../../theme'

import CrossIcon from './assets/cross-icon.svg'
import LobbyFilterIcon from './assets/lobby-filter-icon.svg'

const buttonActiveOpacity = 0.6
const filters = ['Texas', 'PLO', 'Low', 'Mid', 'High']

export interface FilterButtonsProps {
}

export const FilterButtons: FunctionComponent<FilterButtonsProps> = memo(() => {
  const _filterButton = filters.map(() => useRef(null))

  const [opacityValue] = useState(new Animated.Value(1))
  const [opacityValueText] = useState(new Animated.Value(0))
  const numberOfFilters = 10

  const navigation = useNavigation()

  const buttons = filters.map(() => ({
    check: useState(false),
    value: useState(new Animated.Value(0)),
    state: useState(false),
  }))

  return (
    <View style={styles.PanelContainer}>
      <View style={styles.Wrapper}>
        <ScrollView
          style={styles.ScrollViewContainer}
          contentContainerStyle={styles.FilterPanelContentContainer}
          horizontal={true}
          bounces={false}
          overScrollMode={'always'}
          showsHorizontalScrollIndicator={false}
        >
          <View>
            <TouchableOpacity
              style={styles.OverlayFilterButtonContainer}
              activeOpacity={buttonActiveOpacity}
              onPress={() => navigation.navigate('LobbyCashGamesFilterModal')}
            >
              <Animated.View
                style={[
                  styles.NumberOfFiltersContainer,
                  {
                    opacity: opacityValueText,
                    transform: [
                      {
                        scale: opacityValueText.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, 1],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <Text style={styles.NumberOfFiltersText}>
                  {numberOfFilters}
                </Text>
              </Animated.View>
              <Animated.View
                style={[
                  styles.FilterOverlayIconContainer,
                  {
                    opacity: opacityValue,
                    transform: [
                      {
                        scale: opacityValue.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, 1],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <LobbyFilterIcon height={10} width={10} style={styles.FilterOverlayIcon}/>
              </Animated.View>
              <Text style={styles.ButtonTitle}>Filter</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal>
            {filters.map((title, index) => {
              const titleColor = buttons[index].value[0].interpolate({
                inputRange: [0, 1],
                outputRange: [colors.palette.grey9E, colors.palette.blue04],
              })

              const borderColor = buttons[index].value[0].interpolate({
                inputRange: [0, 1],
                outputRange: [colors.palette.grey9E, colors.palette.blue04],
              })

              const iconWidth = buttons[index].value[0].interpolate({
                inputRange: [0, 1],
                outputRange: [0, 16],
              })

              const iconOpacity = buttons[index].value[0]
              const iconScale = buttons[index].value[0]

              const iconContainerStyle = {
                width: iconWidth,
                opacity: iconOpacity,
                transform: [{ scale: iconScale }],
              }

              return (
                <TouchableOpacity
                  key={'button-' + index}
                  style={styles.ButtonContainer}
                  activeOpacity={buttonActiveOpacity}
                  ref={_filterButton[index]}
                  onPress={() => console.warn('handleFilterButtonPress')}
                >
                  <Animated.View style={styles.ButtonBackground}>
                    <Animated.View
                      style={[styles.ButtonBorder, { borderColor }]}
                    >
                      <Animated.Text
                        style={[styles.ButtonTitle, { color: titleColor }]}
                      >
                        {title}
                      </Animated.Text>
                      <Animated.View
                        style={[styles.IconContainer, iconContainerStyle]}
                      >
                        <CrossIcon height={12} width={12} style={styles.Icon}/>
                      </Animated.View>
                    </Animated.View>
                  </Animated.View>
                </TouchableOpacity>
              )
            })}
          </ScrollView>
        </ScrollView>
      </View>
    </View>

  )
})
