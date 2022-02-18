import React, { memo, useRef } from 'react'
import { Animated, ScrollView } from 'react-native'
import { makeStyles } from './filter-buttons.styles'
import { AnimatedButton } from '../../../home-tourney/components/filter-buttons/animated-button'
import { useTheme } from '@theme'

const ANIMATION_DURATION = 150

export interface FilterButtonsProps {
  filter: string
  setFilter: (arg: string) => void
}

const filters = [
  { title: 'all', name: 'All Leaderboards' },
  { title: 'texas', name: 'Texas Holdem' },
  { title: 'plo', name: 'PLO' },
]
export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = memo(props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { filter, setFilter } = props
  const buttons = useRef(filters.map(el => new Animated.Value(el.title === 'all' ? 1 : 0))).current
  const onPressButtonFilter = index => {
    const seletedFilterIndex = filters.findIndex(el => el.title === filter)
    if (index === seletedFilterIndex) {
      return
    }
    const prevAnimatedButton = buttons[seletedFilterIndex]
    const animatedButton = buttons[index]

    const animations = [
      Animated.timing(animatedButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 1,
      }),
      Animated.timing(prevAnimatedButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 0,
      }),
    ]

    Animated.parallel(animations).start(() => {
      setFilter(filters[index].title)
    })
  }
  return (
    <ScrollView horizontal={true} style={styles.Row}>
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
  )
})
