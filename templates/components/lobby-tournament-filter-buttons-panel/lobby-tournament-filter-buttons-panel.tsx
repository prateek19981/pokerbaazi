import * as React from 'react'
import { useRef, useState } from 'react'
import { Animated, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { useObserver } from 'mobx-react-lite'

import { lobbyTournamentFilterButtonsPanelStyles as styles } from './lobby-tournament-filter-buttons-panel.styles'
import LobbyFilterIcon from './assets/lobby-filter-icon.svg'
import CrossIcon from './assets/cross-icon.svg'

import { FilterModal } from '../../screens/lobby-cash-games/components'
import { LobbyTournamentFilterPanelProps } from './lobby-tournament-filter-panel-props'

const blindsFilterValues = ['Low', 'Mid', 'High']
const buyInFilterValues = ['Low', 'Mid', 'High']
const gameTypeFilterValues = ['Texas', 'PLO']
const sortByValues = [
  { label: 'Players: Low to High', value: 0 },
  { label: 'Players: High to Low', value: 1 },
  { label: 'Stakes: Low to High', value: 2 },
  { label: 'Stakes: High to Low', value: 3 },
]
const filterOptions = ['Sort By', 'Blinds', 'Game Type', 'Buy In']

const ANIMATION_DURATION = 250

export const LobbyTournamentFilterButtonsPanel: React.FunctionComponent<LobbyTournamentFilterPanelProps> = (
  props,
) => {
  const { filters = [] } = props
  const _filterButton = gameTypeFilterValues.map(() => useRef(null))
  const [modalVisible, setModalVisible] = useState(false)
  return useObserver(() => (
    <View style={styles.Wrapper}>
      <ScrollView
        style={styles.TopRowContainer}
        contentContainerStyle={styles.scrollContainerStyle}
        horizontal={true}
        bounces={false}
        overScrollMode={'always'}
        showsHorizontalScrollIndicator={false}
      >
        {/*<FilterModal*/}
        {/*  blindsFilterValues={blindsFilterValues}*/}
        {/*  buyInFilterValues={buyInFilterValues}*/}
        {/*  gameTypeFilterValues={gameTypeFilterValues}*/}
        {/*  sortByValues={sortByValues}*/}
        {/*  filterOptions={filterOptions}*/}
        {/*  _filterButtonRef={_filterButton}*/}
        {/*  visible={modalVisible}*/}
        {/*  toggleModal={() => setModalVisible(modalVisible)}*/}
        {/*/>*/}
        <View>
          <TouchableOpacity
            style={styles.OverlayFilterButtonContainer}
            activeOpacity={0.75}
          >
            <View style={styles.FilterOverlayIconContainer}>
              <LobbyFilterIcon height={10} width={10} style={styles.FilterOverlayIcon}/>
            </View>
            <Text style={styles.ButtonTitle}>Filter</Text>
          </TouchableOpacity>
        </View>
        <FilterButtons filters={filters}/>
      </ScrollView>
    </View>
  ))
}

export interface FilterButtonsProps {
  filters?: Array<string>
}

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = (props) => {
  const { filters = [] } = props
  const buttons = filters.map(() => ({
    check: useState(false),
    value: useState(new Animated.Value(0)),
    state: useState(false),
  }))
  const _filterButton = gameTypeFilterValues.map(() => useRef(null))
  return useObserver(() => (
    <View style={styles.FiltersWrapper}>
      {filters.map((title, index) => {
        const titleColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [styles.ButtonTitle.color, styles.ButtonTitleChecked.color],
        })
        const borderColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [
            styles.ButtonBorder.borderColor,
            buttons[index].check[1] && styles.ButtonBorderChecked.borderColor,
          ],
        })

        const iconWidth = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [0, 12 + 4],
        })

        const iconOpacity = buttons[index].value[0]

        const iconScale = buttons[index].value[0]

        const iconContainerStyle = {
          width: iconWidth,
          opacity: iconOpacity,
          transform: [{ scale: iconScale }],
        }

        const handleFilterButtonPress = () => {
          Animated.timing(buttons[index].value[0], {
            duration: ANIMATION_DURATION,
            toValue: buttons[index].check[0] ? 0 : 1,
            useNativeDriver: false,
          }).start()
          buttons[index].check[1]((v) => !v)
        }

        return (
          <TouchableOpacity
            key={'button-' + index}
            style={styles.ButtonContainer}
            activeOpacity={0.75}
            ref={_filterButton[index]}
            onPress={() => {
              setTimeout(() => {
                handleFilterButtonPress()
              }, 0)
            }}
          >
            <Animated.View style={styles.ButtonBackground}>
              <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                <Animated.Text style={[styles.ButtonTitle, { color: titleColor }]}>
                  {title}
                </Animated.Text>
                <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                  <CrossIcon height={12} width={12} style={styles.Icon}/>
                </Animated.View>
              </Animated.View>
            </Animated.View>
          </TouchableOpacity>
        )
      })}
    </View>
  ))
}
