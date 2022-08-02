import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { Animated, InteractionManager, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { styles } from './filter-buttons.styles'
import { AnimatedButton } from './animated-button'
import { TRACK_EVENTS, trackPokerSchoolEvent } from '@utils'
import { useStores } from '@models'

export interface FilterButtonsProps {
  filterDetails?: any
  onClose?: any
  show?: any
  onPress?: any
  filters?: any
  filterGame?: any
  filterAudience?: any
  filterLanguage?: any
  removeFilter?: any
}

const ANIMATION_DURATION = 150

export const FilterButtons: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const store = useStores()
  const { removeFilter, filterDetails, onClose = () => {}, show = false, onPress, filterAudience = 'Audience', filterLanguage = 'Language' } = props
  const [isVisible, setVisible] = useState(show)

  const filters = [
    { title: filterLanguage, key: 'language' },
    { title: filterAudience, key: 'type' }
  ]

  const totalFilterCount = Object.keys(filterDetails).length

  const activeButton = useRef(new Animated.Value(0)).current
  const buttons = useRef(filters.map(el => new Animated.Value(0))).current
  const getFilterPrams = (filter) => ({
    title: filter.title,
    key: filter.key,
    value: !!filterDetails[filter.key],
  })

  const filterValues = filters.map(getFilterPrams)

  useEffect(() => {
    const newValue = totalFilterCount ? 1 : 0
    activeButton.setValue(newValue)
  }, [activeButton, totalFilterCount])

  useEffect(() => {
    filterValues.forEach((el, index) => {
      buttons[index].setValue(el.value ? 1 : 0)
    })
  }, [buttons, filterValues])

  const close = () => {
    onClose()
    setVisible(false)
  }

  const onPressButtonFilter = (title, index) => {
    if (title === 'language') {
      trackPokerSchoolEvent(TRACK_EVENTS.COURSES_FILTER_LANGUAGE, store.AuthStore)
    }
    if (title === 'type') {
      trackPokerSchoolEvent(TRACK_EVENTS.COURSES_FILTER_AUDIENCE, store.AuthStore)
    }
    onPress(title)
    setVisible(true)
    const animatedButton = buttons[index]
    const { key, value } = filterValues[index]
    const newValue = !value

    const animations = [Animated.timing(animatedButton, {
      duration: ANIMATION_DURATION,
      useNativeDriver: false,
      toValue: newValue ? 1 : 0,
    })]

    if (totalFilterCount === 0 && newValue) {
      animations.push(Animated.timing(activeButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 1,
      }))
    } else if (totalFilterCount === 1 && !newValue) {
      animations.push(Animated.timing(activeButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 0,
      }))
    }

    Animated.parallel(animations).start(() => {
      InteractionManager.runAfterInteractions(() => {})
    })
  }

  const getDropIcon = (filter, filterDetails) => {
    return filter.title === filterDetails.type || filter.title === filterDetails.language
  }

  return (
    <View style={styles.Container}>
      <View style={styles.ContentContainer}>
        <ScrollView
          style={styles.ScrollViewContainer}
          contentContainerStyle={styles.FilterPanelContentContainer}
          horizontal={true}
          bounces={false}
          overScrollMode={'always'}
          showsHorizontalScrollIndicator={false}
        >
          <AnimatedButton
            key={'button-Filter'}
            animatedValue={activeButton}
            title='Filter'
            iconPosition='left'
            index={-1}
            numberOfFilters={totalFilterCount}
            onPress={null}
          />
          <ScrollView horizontal>
            {filters.map((filter, index) => {
              const animatedValue = buttons[index]
              return (
                <AnimatedButton
                  key={'button-' + index}
                  animatedValue={animatedValue}
                  title={filter.title}
                  iconPosition='right'
                  index={index}
                  isSelected={getDropIcon(filter, filterDetails)}
                  onRemoveFilter={() => removeFilter(filter.key)}
                  onPress={() => onPressButtonFilter(filter.key, index)}
                />
              )
            })}
          </ScrollView>
        </ScrollView>
      </View>
    </View>
  )
})
