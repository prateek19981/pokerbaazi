import React, { memo, useRef } from 'react'
import { Animated, ScrollView, TouchableOpacity } from 'react-native'
import { styles } from './filter-buttons.styles'
import { colors, Icon } from '@theme'

const ANIMATION_DURATION = 150

export interface FilterButtonsProps {
  filters?: Array<string>
  toggleData?: (arg: string) => void
}

const filtersValue = ['all', 'texas', 'plo']

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = memo(props => {
  const { filters = [], toggleData } = props

  const check = useRef(filters.map((_, i) => (i === 0))).current
  const value = useRef(filters.map((_, i) => new Animated.Value(i === 0 ? 1 : 0))).current

  const handleFilterButtonPress = (index: number) => {
    if (!check[index]) {
      toggleData(filtersValue[index])
    } else {
      toggleData(filtersValue[0])
    }

    filters.forEach((_, i) => {
      let toValue
      let checkValue

      if (i === index) {
        toValue = check[i] ? 0 : 1
        checkValue = !check[i]
      } else {
        toValue = 0
        checkValue = false
      }

      Animated.timing(value[i], {
        duration: ANIMATION_DURATION,
        toValue,
        useNativeDriver: false,
      }).start()
      check[i] = checkValue
    })
  }

  return (
    <ScrollView horizontal={true} style={styles.Row}>
      {filters.map((title, index) => {

        const color = value[index].interpolate({
          inputRange: [0, 1],
          outputRange: [colors.palette.grey9E, colors.palette.blue04],
        })

        const iconWidth = value[index].interpolate({
          inputRange: [0, 1],
          outputRange: [0, 12 + 4],
        })

        const iconOpacity = value[index]

        const iconScale = value[index]

        const iconContainerStyle = {
          width: iconWidth,
          opacity: iconOpacity,
          transform: [{ scale: iconScale }]
        }

        return (
          <TouchableOpacity
            key={'button-' + index}
            style={styles.ButtonContainer}
            activeOpacity={0.75}
            onPress={() => { handleFilterButtonPress(index) }}
          >
            <Animated.View style={[styles.ButtonBorder, { borderColor: color }]}>
              <Animated.Text style={[styles.TableButtonTitle, { color }]}>{title}</Animated.Text>
              <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                <Icon name={'header-cross-filled'} size={13} style={styles.TableRoundButton} color={colors.palette.blue04} />
              </Animated.View>
            </Animated.View>
          </TouchableOpacity>
        )
      })}
    </ScrollView>
  )
})
