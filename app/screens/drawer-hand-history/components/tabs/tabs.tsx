import React, { useState } from 'react'
import { TouchableOpacity, View, Image, Text } from 'react-native'
import Animated from 'react-native-reanimated'
import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'
import { Device } from '@utils'
import { CardView } from '../../../../components'
import { colors, Icon } from '@theme'
import { filters } from '../../constants'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

const windowWidth = Device.screenWidth
const BUTTON_ACTIVE_OPACITY = 0.6
const ScreenID = 'HandHistory.TabFilter'
const { multiply, Extrapolate } = Animated

export const Tabs: React.FunctionComponent<TabsProps> = observer((props) => {
  const {
    state,
    descriptors,
    navigation,
    position,
    tables,
    setTables,
  } = props
  const [route, setRoute] = useState(state.routes?.[0]?.name || '')
  const rootStore = useStores()

  const { selectedFilter, gameType, setFilter } = rootStore.GamingHistoryStore

  const TAB_WITH = windowWidth / state.routes.length
  return (
    <View>
      <CardView style={styles.Container}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key]
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
                ? options.title
                : route.name

          const isFocused = state.index === index

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            })

            if (!isFocused && !event.defaultPrevented) {
              setRoute(route.name)
              navigation.navigate(route.name)
            }
          }

          const inputRange = state.routes.map((_, i) => i)
          const opacity = Animated.interpolate(position, {
            inputRange,
            outputRange: inputRange.map(i => (i === index ? 1 : 0.5)),
          })

          const getTranslateX = (position, routes, TAB_WITH) => {
            const inputRange = routes.map((_, i) => i)

            const outputRange = routes.reduce((acc, _, i) => {
              if (i === 0) return [0]
              return [...acc, acc[i - 1] + TAB_WITH]
            }, [])

            return Animated.interpolate(position, {
              inputRange,
              outputRange,
              extrapolate: Extrapolate.CLAMP,
            })
          }

          const translateX = state.routes.length > 1 ? getTranslateX(position, state.routes, TAB_WITH) : 0

          return (
            <TouchableOpacity
              key={`tab-${index}`}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.ButtonContainer}
            >
              <Animated.Text style={[styles.TextStyle, { opacity, color: colors.palette[isFocused ? 'blue67' : 'grey9E'] }]}>{label}</Animated.Text>
              <Animated.View
                style={[{ opacity: index === 0 ? 1 : 0, transform: [{ translateX }] }, styles.IndicatorStyle]}
              />
            </TouchableOpacity>
          )
        })}
      </CardView>
      <Filter selectedFilter={selectedFilter[gameType]?.value} onChange={(value) => setFilter(ScreenID, value)}/>
    </View>
  )
})

interface FilterProps {
  selectedFilter: string
  onChange: any
}

const Filter = (props: FilterProps) => {
  const { onChange, selectedFilter } = props
  return (
    <View style={styles.FilterContainer}>
      {filters.map((filter, index) => {
        const isSelected = selectedFilter === filter.name
        return (
          <TouchableOpacity
            key={filter.name}
            onPress={() => onChange(filter.name)}
            style={[styles.FilterButton, index !== 0 && styles.FilterBetweenSpace, isSelected && styles.SelectedFilter]}
          >
            <Text style={[styles.FilterText, isSelected && styles.SelectedFilterText]}>{filter.name}</Text>
            {isSelected && (
              <TouchableOpacity onPress={() => onChange('')} style={styles.RemoveFilter}>
                <Icon name={'header-cross-filled'} size={14} color={colors.palette.blue67} />
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        )
      })}
    </View>
  )
}
