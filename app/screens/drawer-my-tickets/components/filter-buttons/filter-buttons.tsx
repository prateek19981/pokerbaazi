import React, { useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomAnimatedText, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './filter-buttons.styles'

const ANIMATION_DURATION = 150

export interface FilterButtonsProps {
  filters?: Array<string>
  toggleData?: FunctionType
}

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { filters = [], toggleData } = props
  const buttons = filters.map(() => ({
    check: useState(false),
    value: useState(new Animated.Value(0)),
    state: useState(false)
  }))
  const filterButton = filters.map(() => useRef(null))
  return (
    <View style={styles.Row}>
      {filters.map((title, index) => {
        const titleColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [colors.palette.grey9E, isDark ? colors.palette.whiteEA : colors.palette.blue04]
        })
        const borderColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [colors.palette.grey9E, buttons[index].check[1] && (isDark ? colors.palette.whiteEA : colors.palette.blue04)]
        })

        const iconWidth = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [0, 12 + 4]
        })

        const iconOpacity = buttons[index].value[0]

        const iconScale = buttons[index].value[0]

        const iconContainerStyle = {
          width: iconWidth,
          opacity: iconOpacity,
          transform: [{ scale: iconScale }]
        }

        const handleFilterButtonPress = () => {
          if (!buttons[index].check[0]) {
            if (index === 0) {
              toggleData('used')
            } else if (index === 1) {
              toggleData('expired')
            } else if (index === 2) {
              toggleData('refunded')
            }
          } else {
            toggleData('pastTickets')
          }

          buttons.forEach((item, i) => {
            if (i === index) {
              Animated.timing(buttons[index].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: buttons[index].check[0] ? 0 : 1
              }).start()
              buttons[index].check[1]((v) => !v)
            } else {
              Animated.timing(buttons[i].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: 0
              }).start()
              buttons[i].check[1](false)
            }
          })
        }

        return (
          <CustomTouchableOpacity
            key={'button-' + index}
            style={styles.ButtonContainer}
            ref={filterButton[index]}
            onPress={() => {
              setTimeout(() => {
                handleFilterButtonPress()
              }, 0)
            }}
          >
            <Animated.View style={styles.ButtonBackground}>
              <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                <CustomAnimatedText style={[styles.TableButtonTitle, { color: titleColor }]}>{title}</CustomAnimatedText>
                <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                  <Icon
                    name={'header-cross-filled'}
                    size={13}
                    style={styles.TableRoundButton}
                    color={isDark ? colors.palette.whiteEA : colors.palette.blue04}
                  />
                </Animated.View>
              </Animated.View>
            </Animated.View>
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )
})
