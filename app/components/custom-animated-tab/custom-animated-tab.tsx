import React, { observer } from 'mobx-react-lite'
import { FunctionComponent, Fragment } from 'react'
import { View, Text, ViewStyle } from 'react-native'
import { EXTRA_TAB_WIDTH, GLOWING_TAB_HEIGHT, styles, TAB_HEIGHT, TAB_WIDTH } from './custom-animated-tab.styles'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { colors } from '@theme'
import { animateTiming } from '../../screens/poker-tables/poker-table-view-new/blocks'
import { Device, images } from '@utils'

interface CustomAnimatedTabsProps {
  tabs: {
    title: string
    id: string
  }[]
  onPress?: (id: string) => void
  selectedTab?: string
  containerStyle?: ViewStyle
}

export const CustomAnimatedTabs: FunctionComponent<CustomAnimatedTabsProps> = observer((props) => {
  const { tabs, onPress, selectedTab, containerStyle } = props
  const sliderLeftRight = useSharedValue(0)
  const activeGlowingTab = useSharedValue(0)
  const inActiveGlowingTab = useSharedValue(0)

  const SlideLeftRight = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: interpolate(sliderLeftRight.value, [0, 1], [0, TAB_WIDTH / 2]) }],
    }
  })

  const ActiveGlowingTab = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: interpolate(activeGlowingTab.value, [0, 1], [0, TAB_WIDTH / 2 - EXTRA_TAB_WIDTH]) }],
    }
  })

  const InActiveGlowingTab = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: interpolate(inActiveGlowingTab.value, [0, 1], [0, -TAB_WIDTH / 2 + EXTRA_TAB_WIDTH]) }],
    }
  })

  const handleTabShifting = (index, id) => {
    animateTiming(sliderLeftRight, index, { duration: 600 })
    animateTiming(activeGlowingTab, index, { duration: 600 })
    animateTiming(inActiveGlowingTab, index, { duration: 600 })
    onPress?.(id)
  }

  return (
    <View style={[styles.Container, containerStyle]}>
      <View style={styles.TabsContainer}>
        {tabs.map((item, index) => {
          return (
            <Fragment key={item.id}>
              <CustomTouchableOpacity onPress={() => handleTabShifting(index, item.id)} activeOpacity={1} style={styles.Tab}>
                <View style={styles.TabTitleContainer}>
                  <Text style={[styles.TabTitle, { color: selectedTab === item.id ? colors.palette.yellowE31 : colors.palette.greyD3D }]}>
                    {item.title}
                  </Text>
                </View>
              </CustomTouchableOpacity>
              <Animated.View
                style={[
                  styles.GlowingTab,
                  {
                    top: TAB_HEIGHT - GLOWING_TAB_HEIGHT / 2.3,
                  },
                  ActiveGlowingTab,
                ]}
              >
                <CustomImage style={styles.GlowingTabImage} source={images['image_glowing_tab']} resizeMode={'contain'} />
              </Animated.View>
              <Animated.View
                style={[
                  styles.GlowingTab,
                  {
                    top: (-GLOWING_TAB_HEIGHT / 2) * Device.tableScale,
                    left: TAB_WIDTH / 2 - EXTRA_TAB_WIDTH,
                  },
                  InActiveGlowingTab,
                ]}
              >
                <CustomImage style={styles.GlowingTabImage} source={images['image_glowing_tab']} resizeMode={'contain'} />
              </Animated.View>
            </Fragment>
          )
        })}
        <Animated.View style={[styles.SlidingContainer, SlideLeftRight]}></Animated.View>
      </View>
    </View>
  )
})
