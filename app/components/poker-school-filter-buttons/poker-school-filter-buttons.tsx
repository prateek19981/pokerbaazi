import React, { memo, useEffect, useState } from 'react'
import { Animated, View, ScrollView } from 'react-native'

import { colors } from '@theme'

import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { PokerSchoolFilterButtonsProps } from './poker-school-filter-buttons.props'
import { styles } from './poker-school-filter-buttons.styles'

const ANIMATION_DURATION = 250

export const PokerSchoolFilterButtons: React.FunctionComponent<PokerSchoolFilterButtonsProps> = memo((props) => {
  const { filters = [], setDataFilter, style, reloading, focused } = props
  const buttons = filters.map(el => new Animated.Value(el.name === 'all' ? 1 : 0))
  const [filter, setFilter] = useState('all')

  const handleFilterButtonPress = index => {
    const selectedFilterIndex = filters.findIndex(el => el.name === filter)
    if (index === selectedFilterIndex) {
      return
    }
    const prevAnimatedButton = buttons[selectedFilterIndex]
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
      setFilter(filters[index].name)
      setDataFilter(filters[index].name)
    })
  }

  useEffect(() => {
    handleFilterButtonPress(0)
  }, [reloading, focused])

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

          return (
            <CustomTouchableOpacity
              key={'button-' + index}
              style={styles.ButtonContainer}
              onPress={() => handleFilterButtonPress(index)}
            >
              <Animated.View style={styles.ButtonBackground}>
                <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                  <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>{el.title}</Animated.Text>
                </Animated.View>
              </Animated.View>
            </CustomTouchableOpacity>
          )
        })}
      </ScrollView>
    </View>

  )
})
