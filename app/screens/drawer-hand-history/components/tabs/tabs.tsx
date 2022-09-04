import React from 'react'
import { Animated, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomAnimatedText, CustomText, CustomTouchableOpacity } from '@components'
import { Device } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

import { filters } from '../../constants'

import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'

const windowWidth = Device.screenWidth
const screenId = 'HandHistory.TabFilter'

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
          <CustomTouchableOpacity
            key={filter.name}
            onPress={() => onChange(filter.name)}
            style={[styles.FilterButton, index !== 0 && styles.FilterBetweenSpace, isSelected && styles.SelectedFilter]}
          >
            <CustomText style={[styles.FilterText, isSelected && styles.SelectedFilterText]}>{filter.name}</CustomText>
            {isSelected && (
              <CustomTouchableOpacity onPress={() => onChange('')} style={styles.RemoveFilter}>
                <Icon name={'header-cross-filled'} size={14} color={colors.palette.blue67} />
              </CustomTouchableOpacity>
            )}
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )
}

export const Tabs: React.FunctionComponent<TabsProps> = observer((props) => {
  const { state, descriptors, navigation, position } = props

  const store = useStores()

  const { selectedFilter, gameType } = store.GamingHistoryStore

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
              navigation.navigate(route.name)
            }
          }

          const inputRange = state.routes.map((_, i) => i)
          const opacity = position.interpolate({
            inputRange,
            outputRange: inputRange.map(i => (i === index ? 1 : 0.5)),
          })

          const getTranslateX = (position, routes, TAB_WITH) => {
            const inputRange = routes.map((_, i) => i)

            const outputRange = routes.reduce((acc, _, i) => {
              if (i === 0) return [0]
              return [...acc, acc[i - 1] + TAB_WITH]
            }, [])

            return position.interpolate({
              inputRange,
              outputRange,
              extrapolate: 'clamp',
            })
          }

          const translateX = state.routes.length > 1 ? getTranslateX(position, state.routes, TAB_WITH) : 0

          return (
            <CustomTouchableOpacity
              key={`tab-${index}`}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.ButtonContainer}
            >
              <CustomAnimatedText style={[styles.TextStyle, { opacity, color: isFocused ? colors.palette.blue67 : colors.palette.grey9E }]}>{label}</CustomAnimatedText>
              <Animated.View style={[{ opacity: index === 0 ? 1 : 0, transform: [{ translateX }] }, styles.IndicatorStyle]} />
            </CustomTouchableOpacity>
          )
        })}
      </CardView>
      <Filter selectedFilter={selectedFilter[gameType]?.value} onChange={(value) => store.GamingHistoryStore.setFilter(screenId, value)}/>
    </View>
  )
})
