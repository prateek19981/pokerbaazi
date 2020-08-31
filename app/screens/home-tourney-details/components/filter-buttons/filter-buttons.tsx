import * as React from 'react'
import { useRef, useState } from 'react'
import { Animated, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { useObserver } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { styles } from './filter-buttons.styles'
import LobbyFilterIcon from './assets/lobby-filter-icon.svg'

// import { FilterModal } from '../../screens/home-cash-games/components'
import { FilterButtonsProps } from './filter-buttons.props'
import { colors, Icon } from '@theme'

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

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = (
  props,
) => {
  const { filters = [] } = props
  const navigation = useNavigation()
  const _filterButton = gameTypeFilterValues.map(() => useRef(null))
  const [modalVisible, setModalVisible] = useState(false)
  const buttons = filters.map(() => ({
    check: useState(false),
    value: useState(new Animated.Value(0)),
    state: useState(false),
  }))
  // const _filterButton = gameTypeFilterValues.map(() => useRef(null))

  return useObserver(() => (
    <View style={styles.Container}>
      <ScrollView
        style={styles.TopRowContainer}
        contentContainerStyle={styles.ScrollContainerStyle}
        horizontal={true}
        bounces={false}
        overScrollMode={'always'}
        showsHorizontalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.OverlayFilterButtonContainer}
          onPress={() => navigation.navigate('HomeTourneyFilterModal')}
          activeOpacity={0.75}
        >
          <View style={styles.FilterOverlayIconContainer}>
            <LobbyFilterIcon height={10} width={10} style={styles.FilterOverlayIcon}/>
          </View>
          <Text style={styles.TableButtonTitle}>Filter</Text>
        </TouchableOpacity>
        {/* <FilterButtons filters={filters}/> */}
        <View style={styles.FiltersWrapper}>
          {filters.map((title, index) => {
            const titleColor = buttons[index].value[0].interpolate({
              inputRange: [0, 1],
              outputRange: [styles.TableButtonTitle.color, styles.ButtonTitleChecked.color],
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
                    <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>
                      {title}
                    </Animated.Text>
                    <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                      <Icon name={'header-cross-filled'}
                        size={12}
                        color={colors.palette.blue04}
                        style={styles.TableRoundButton}/>
                    </Animated.View>
                  </Animated.View>
                </Animated.View>
              </TouchableOpacity>
            )
          })}
        </View>
      </ScrollView>
    </View>
  ))
}
