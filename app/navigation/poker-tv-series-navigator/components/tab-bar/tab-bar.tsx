import React, { useEffect } from 'react'
import { CustomFastText, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './tab-bar.styles'
import { useStores } from '@models'

export const TabBar = ({ state, navigation, groupType, tabs }) => {
  const store = useStores()
  const selectedroute = state.routeNames[state.index]
  useEffect(() => {
    if (selectedroute) {
      store?.PokerTvStore?.setSeriesSelectedFilterTabName?.(selectedroute)
    }
  }, [selectedroute])

  return (
    <CustomView style={styles.Container}>
      {state.routes.map((route, index) => {
        const label = tabs?.[index]?.label
        const isFocused = state.index === index

        const onPress = (): void => {
          const isFocused = state.key === route?.key
          if (route) {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true
            })

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params)
            }
          }
        }

        const testID = groupType ? `series-group-${groupType}-${label}` : `${label}`

        return (
          <CustomTouchableOpacity
            key={testID}
            testID={testID}
            onPress={onPress}
            style={[styles.TabBarButton, isFocused && styles.TabBarButtonFocused]}
          >
            <CustomFastText style={[styles.TabLabel, isFocused && styles.TabLabelFocused]}>{label}</CustomFastText>
          </CustomTouchableOpacity>
        )
      })}
    </CustomView>
  )
}
