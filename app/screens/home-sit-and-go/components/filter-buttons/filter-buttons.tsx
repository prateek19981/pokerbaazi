import React, { FunctionComponent, useEffect, useRef } from 'react'
import { Animated, InteractionManager, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { AnimatedButton } from './animated-button'
import { LOBBY_TYPE } from '@constants'

import { makeStyles } from './filter-buttons.styles'
import { useTheme } from '@theme'

const filters = [
  { title: 'mySng', name: 'My Sit&Gos', key: 'mySng' },
  { title: 'holdem', name: 'Hold\'em', key: 'holdem' },
  { title: 'plo', name: 'PLO', key: 'plo' },
  { title: 'lowBuyIn', name: 'Low (<= ₹100)', key: 'lowBuyIn' },
  { title: 'midBuyIn', name: 'Mid (₹101-500)', key: 'midBuyIn' },
  { title: 'highBuyIn', name: 'High (> ₹500)', key: 'highBuyIn' },
  { title: 'hyperTurbo', name: 'Hyper Turbo', key: 'hyperTurbo' },
  { title: 'turbo', name: 'Turbo', key: 'turbo' },
  { title: 'timeBomb', name: 'Time Bomb', key: 'timeBomb' },
  { title: 'satellites', name: 'Satellites', key: 'satellites' },
]

export interface FilterButtonsProps {
  filterDetails: any
}
const ANIMATION_DURATION = 150

export const FilterButtons: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterDetails } = props
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const activeButton = useRef(new Animated.Value(0)).current
  const buttons = useRef(filters.map(() => new Animated.Value(0))).current
  const getFilterPrams = (filter) => ({ key: filter.key, value: filterDetails[filter.key] })
  const filterValues = filters.map(getFilterPrams)

  useEffect(() => {
    filterValues.forEach((el, index) => {
      buttons[index].setValue(el.value ? 1 : 0)
    })
  }, [buttons, filterValues])

  const onPressButtonFilter = (index) => {
    const animatedButton = buttons[index]
    const { key, value } = filterValues[index]
    if (key === 'mySng') {
      navigation.navigate('HomeTourneyRegistered', { lobbyType: LOBBY_TYPE.SNG, uri: '' })
      return
    }

    const newValue = !value

    const animations = [
      Animated.timing(animatedButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: newValue ? 1 : 0,
      })
    ]

    if (newValue) {
      animations.push(Animated.timing(activeButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 1,
      }))
    } else {
      animations.push(Animated.timing(activeButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 0,
      }))
    }

    Animated.parallel(animations).start(() => {
      InteractionManager.runAfterInteractions(() => {
        if (['hyperTurbo', 'turbo'].includes(key) && newValue) {
          filterDetails.applyFilter({ hyperTurbo: false, turbo: false, [key]: newValue })
        } else if (['holdem', 'plo'].includes(key) && newValue) {
          filterDetails.applyFilter({ holdem: false, plo: false, [key]: newValue })
        } else {
          filterDetails.applyFilter({ [key]: newValue })
        }
      })
    })
  }

  return (
    <View style={styles.Container}>
      <View style={styles.ContentContainer}>
        <View
          style={styles.ScrollViewContainer}
        >
          <ScrollView
            horizontal={true}
            overScrollMode={'always'}
            showsHorizontalScrollIndicator={false}
          >
            <View style={styles.FilterButtonsWrapper}/>
            {filters.map(({ title, name }, index) => {
              const animatedValue = buttons[index]

              return (
                <AnimatedButton
                  key={'button-' + index}
                  animatedValue={animatedValue}
                  title={title}
                  displayTitle={name}
                  iconPosition="right"
                  index={index}
                  onPress={onPressButtonFilter}
                />
              )
            })}
          </ScrollView>
        </View>
      </View>
    </View>
  )
})
