import React from 'react'
import { View } from 'react-native'
import { CustomFastText, CustomTouchableOpacity } from '@components'
import { styles } from './tab-bar.styles'

export const TabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.Container}>
      {state.routes.map((route, index) => {
        const target = route.key
        const { options } = descriptors[route.key]
        const focused = state.index === index
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target,
            canPreventDefault: true,
          })

          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params)
          }
        }

        return (
          <CustomTouchableOpacity key={route.key} onPress={onPress} style={[styles.TabBarButton, focused && styles.TabBarButtonFocused]}>
            <CustomFastText style={[styles.TabLabel, focused && styles.TabLabelFocused]}>{options.label}</CustomFastText>
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )
}
