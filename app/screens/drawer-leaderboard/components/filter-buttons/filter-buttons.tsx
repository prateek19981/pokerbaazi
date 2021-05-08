import React, { FunctionComponent, useRef, useState } from 'react'
import { Animated, InteractionManager, ScrollView, TouchableOpacity, View } from 'react-native'
import { observer, useObserver } from 'mobx-react-lite'

import { styles } from './filter-buttons.styles'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

const filters = ['Texas', 'PLO', 'Low', 'Mid', 'High']

const ANIMATION_DURATION = 150

export interface FilterButtonsProps {
  filters?: Array<string>
  toggleData?: Function
}

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = observer(props => {
  const { filters = [], toggleData } = props
  const buttons = filters.map((_, i) => ({
    check: useState(i === 0),
    value: useState(new Animated.Value(i === 0 ? 1 : 0)),
    state: useState(false),
  }))

  const filterButton = filters.map(() => useRef(null))
  return useObserver(() => (
    <ScrollView horizontal={true} style={styles.Row}>
      {filters.map((title, index) => {
        const titleColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [colors.palette.grey9E, colors.palette.blue04],
        })
        const borderColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [
            colors.palette.grey9E,
            buttons[index].check[1] && colors.palette.blue04,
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
          if (!buttons[index].check[0]) {
            if (index === 0) {
              toggleData('all')
            }
            else if (index === 1) {
              toggleData('texas')
            } else if (index === 2) {
              toggleData('plo')
            }
          } else {
            toggleData('all')
          }

          buttons.map((item, i) => {
            if (i === index) {
              Animated.timing(buttons[index].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: buttons[index].check[0] ? 0 : 1,
              }).start()
              buttons[index].check[1](v => !v)
            } else {
              Animated.timing(buttons[i].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: 0,
              }).start()
              buttons[i].check[1](false)
            }
          })
        }

        return (
          <TouchableOpacity
            key={'button-' + index}
            style={styles.ButtonContainer}
            activeOpacity={0.75}
            ref={filterButton[index]}
            onPress={() => {
              setTimeout(() => {
                handleFilterButtonPress()
              }, 0)
            }}
          >
            <Animated.View style={styles.ButtonBackground}>
              <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>{title}</Animated.Text>
                <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                  <Icon name={'header-cross-filled'} size={13} style={styles.TableRoundButton} color={colors.palette.blue04} />
                </Animated.View>
              </Animated.View>
            </Animated.View>
          </TouchableOpacity>
        )
      })}
    </ScrollView>
  ))
})
