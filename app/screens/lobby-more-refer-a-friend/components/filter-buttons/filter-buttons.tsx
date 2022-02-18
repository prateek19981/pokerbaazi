import React, { useRef, useState, memo } from 'react'
import { Animated, ScrollView } from 'react-native'

import { CustomTouchableOpacity } from '@components'
import { TRANSACTION_ANIMATION_DURATION } from '@constants'
import { colors, Icon } from '@theme'

import { FilterButtonsProps } from './filter-buttons.props'
import { styles } from './filter-buttons.styles'

const FilterButtons: React.FunctionComponent<FilterButtonsProps> = memo((props) => {
  const { filters = [], onPress, filterApplied } = props
  const checkSelectedItem = (item) => {
    return filterApplied?.label === item
  }
  const buttons = filters.map((item) => ({
    check: useState(checkSelectedItem(item)),
    value: useState(new Animated.Value(checkSelectedItem(item) ? 1 : 0)),
    state: useState(checkSelectedItem(item)),
  }))

  const filterButton = useRef([]).current

  return (
    <ScrollView horizontal={true} style={styles.Row} showsHorizontalScrollIndicator={false}>
      {filters.map((title, index) => {
        const titleColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [colors.palette.grey9E, colors.palette.blue04],
        })
        const borderColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [colors.palette.grey9E, buttons[index].check[1] && colors.palette.blue04],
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
          buttons.forEach((item, i) => {
            if (i === index) {
              Animated.timing(buttons[i].value[0], {
                duration: TRANSACTION_ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: buttons[i].check[0] ? 0 : 1,
              }).start()
              buttons[i].check[1]((!buttons[i].check[0]))
            } else {
              Animated.timing(buttons[i].value[0], {
                duration: TRANSACTION_ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: 0,
              }).start()
              buttons[i].check[1](false)
            }
          })
          onPress(buttons[index].check[0], index)
        }

        return (
          <CustomTouchableOpacity
            key={'button-' + index}
            style={styles.ButtonContainer}
            ref={ref => { filterButton[index] = ref }}
            onPress={handleFilterButtonPress}
          >
            <Animated.View style={styles.ButtonBackground}>
              <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>{title}</Animated.Text>
                <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                  <Icon
                    name={'header-cross-filled'}
                    size={13}
                    style={styles.TableRoundButton}
                    color={colors.palette.blue04}
                  />
                </Animated.View>
              </Animated.View>
            </Animated.View>
          </CustomTouchableOpacity>
        )
      })}
    </ScrollView>
  )
})

export default FilterButtons
