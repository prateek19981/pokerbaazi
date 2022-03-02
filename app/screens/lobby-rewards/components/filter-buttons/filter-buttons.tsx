import * as React from 'react'
import { memo, useState } from 'react'
import { Animated, View, ScrollView } from 'react-native'
import { styles } from './filter-button.styles'
import { colors } from '@theme'
import { CustomTouchableOpacity } from '@components'

export interface FilterButtonsProps {
  filters: Array<{title, name}>
  setDataFilter: (arg) => void
}

const ANIMATION_DURATION = 250

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = memo((props) => {
  const { filters = [], setDataFilter } = props
  const buttons = filters.map(el => new Animated.Value(el.name === 'all' ? 1 : 0))
  const [filter, setFilter] = useState('all')

  return (
    <View style={styles.Row}>
      <ScrollView
        horizontal={true}
        overScrollMode={'always'}
        showsHorizontalScrollIndicator={false}
      >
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
          // const iconWidth = buttons[index].value[0].interpolate({
          //   inputRange: [0, 1],
          //   outputRange: [0, 12 + 4],
          // })
          // const iconOpacity = buttons[index].value[0]
          // const iconScale = buttons[index].value[0]
          // const iconContainerStyle = {
          //   width: iconWidth,
          //   opacity: iconOpacity,
          //   transform: [{ scale: iconScale }],
          // }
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
          return (
            <CustomTouchableOpacity
              key={'button-' + index}
              style={styles.ButtonContainer}
              onPress={() => {
                setTimeout(() => {
                  handleFilterButtonPress(index)
                }, 0)
              }}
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
