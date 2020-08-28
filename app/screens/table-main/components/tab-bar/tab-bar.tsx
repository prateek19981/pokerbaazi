import React, { useState, useEffect, useRef } from 'react'
import { Image, Text, TouchableOpacity, View, StyleSheet } from 'react-native'
import { Badge } from 'react-native-elements'
import Animated from 'react-native-reanimated'
import { DrawerActions } from '@react-navigation/native'
import { IconCard } from '@components'
import { cardDecks } from '../../../../components/icon-card/assets/index'

import { colors } from '@theme'

import { tableDimensions } from '../../adjuster'

import { TabBarProps } from './tab-bar.props'
import { styles } from './tab-bar.styles'
import { lineIcons } from '../../../../components/icon-card/assets'

const menu = require('./assets/menu.png')
const tableSwitchGlow = require('./assets/table-switch-glow.png')
const tableSwitchNoGlow = require('./assets/table-switch-no-glow.png')
const plus = require('./assets/plus.png')
const stats = require('./assets/stats.png')

const tabWidth = 79 * tableDimensions.ratio

const {
  interpolate,
  multiply,
  Extrapolate,
} = Animated

export const TabBar: React.FunctionComponent<TabBarProps> = ({ state, navigation, position, onCreateTable }) => {
  const [isCrossFadeAnim, triggerCrossFadeAnim] = useState<boolean>(true)
  const [timerValues, setTimerValues] = useState(15)
  let timerInterval = null
  const onOpenDrawer = () => {
    navigation.dispatch(DrawerActions.toggleDrawer())
  }

  const onPressButton = (route) => {
    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    })
    setTimerValues(15)
    if (!event.defaultPrevented) {
      navigation.navigate(route.name)
    }
  }

  const addTable = () => {
    onCreateTable()
  }

  useEffect(() => {
    if (timerValues > 0) {
      timerInterval = setTimeout(() => {
        setTimerValues(prevState => prevState - 1)
      }, 1000)
    }
    return () => clearTimeout(timerInterval)
  }, [timerValues],
  )

  const translateX = isCrossFadeAnim
    ? multiply(position, tabWidth)
    : state.index * tabWidth

  return (
    <View style={styles.Container}>
      <TouchableOpacity onPress={onOpenDrawer}>
        <Image
          style={styles.Icon}
          source={menu}
        />
      </TouchableOpacity>
      <View style={styles.ButtonsContainer}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index

          const opacity = interpolate(position, {
            inputRange: [index - 1, index, index + 1],
            outputRange: [0.5, 1, 0.5],
            extrapolate: Extrapolate.CLAMP,
          })

          const inputRange = state.routes.map((_, i) => i)
          const shadowOpacity = inputRange.length <= 1 ? 1 : interpolate(position, {
            inputRange,
            outputRange: inputRange.map(i => (i === index ? 1 : 0)),
          })

          return (
            <View key={`tab-${index}`}>
              <TouchableOpacity
                activeOpacity={1}
                disabled={isFocused}
                onPress={() => onPressButton(route)}
                style={styles.ButtonTab}
              >
                {/* {index === 1 && (<Image style={styles.IconWarning} source={images.warning} />)} */}
                <Image
                  resizeMode={'contain'}
                  style={styles.ButtonShadow}
                  source={tableSwitchNoGlow}
                />
                <Animated.Image
                  resizeMode={'contain'}
                  style={[styles.ButtonShadow, { opacity: shadowOpacity }]}
                  source={tableSwitchGlow}
                />
                <Animated.Text style={{ opacity, color: colors.palette.white }}>
                  {isFocused ? <><IconCard deck='solid' card='2C' style={styles.TabCard}/> <IconCard deck='solid'
                    card='2C' style={styles.TabCard}/></> : `Table ${index + 1}`}
                </Animated.Text>
              </TouchableOpacity>
              {!isFocused
                ? <Badge value={timerValues}
                  textStyle={styles.badgeText}
                  badgeStyle={styles.badge}
                  containerStyle={[styles.badgeContainer]}/> : null}
            </View>

          )
        })}

        {state.routes.length < 3 && (
          <TouchableOpacity
            style={styles.ButtonTab}
            onPress={addTable}
          >
            <Image style={styles.IconPlus} source={plus}/>
            <Text style={styles.ButtonTitle}>Join Similar</Text>
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity onPress={() => {
      }}>
        <Image style={styles.Icon} source={stats}/>
      </TouchableOpacity>
    </View>
  )
}
