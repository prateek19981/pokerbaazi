import React, { memo } from 'react'
import { View } from 'react-native'
import { CustomFastText, CustomImage, CustomTouchableOpacity } from '@components'
import { styles } from './tab-bar.styles'
import { POKER_TV_TABS } from '@constants'
import { images } from '@utils'

interface TabIconProps {
  focused: boolean
  name: string
}

const TabIcon = memo((props: TabIconProps) => {
  const { focused = false, name = '' } = props
  const imageName = name === POKER_TV_TABS.learn.name
    ? (focused ? 'image_learn_tab_icon_focused' : 'image_learn_tab_icon')
    : (focused ? 'image_poker_tv_tab_icon_focused' : 'image_poker_tv_tab_icon')

  return <CustomImage source={images[imageName]} style={[styles.TabIcon, !focused && styles.TabUnfocusedStyle]} />
})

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
            <TabIcon focused={focused} name={route.name} />
            <CustomFastText style={[styles.TabLabel, focused && styles.TabLabelFocused]}>{options.label}</CustomFastText>
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )
}
