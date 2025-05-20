import { ReanimatedFlatList } from '@components'
import {
  IPSLHomeTabs,
  PSLHomeTabName,
  PSL_HOME_BANNER_HEIGHT,
  PSL_HOME_TAB_OUTER_HEIGHT,
  HEADER_HEIGHT,
  PSL_HOME_TAB_INNER_HEIGHT
} from '@constants'
import { colors, fonts } from '@theme'
import { PSLTabItem } from '../../../screens/psl/components/psl-tab-item'
import React, { forwardRef, JSX, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { FlatList, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import Reanimated, { LinearTransition, SharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated'

const styles = StyleSheet.create({
  TabViewContainer: {
    position: 'absolute',
    top: PSL_HOME_BANNER_HEIGHT,
    left: 0,
    right: 0,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ContainerStyle: {
    flexGrow: 0
  } as ViewStyle,

  ContentContainerStyle: {
    paddingHorizontal: 16,
    gap: 8,
    paddingTop: PSL_HOME_TAB_INNER_HEIGHT,
    paddingBottom: PSL_HOME_TAB_INNER_HEIGHT,
    height: PSL_HOME_TAB_OUTER_HEIGHT + PSL_HOME_TAB_INNER_HEIGHT,
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  TabBarButtonSelected: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  TabBarButtonText: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  TabBarButtonTextSelected: {
    color: colors.palette.black00
  } as TextStyle
})

const getScrollToIndex = (currentIndex: number): number => {
  switch (currentIndex) {
    case 3:
      return 2
    case 4:
      return 3
    case 5:
      return 4
    default:
      return 0
  }
}
export interface ITabBarTabsRef {
  setSelectedIndex: (index: number) => void
}

interface ITabBarTabsProps {
  pslTabs: IPSLHomeTabs[]
  onPress?: (routeName: PSLHomeTabName) => void
  scrollY: SharedValue<number>
  initialTab: PSLHomeTabName
}

export const TabBarTabs = memo(
  forwardRef((props: ITabBarTabsProps, ref: Ref<ITabBarTabsRef>) => {
    const tabScrollRef = useRef<FlatList | null>(null)
    const { pslTabs, onPress, scrollY, initialTab } = props
    const [selectedIndex, setSelectedIndex] = useState<number>(
      pslTabs?.findIndex((tab) => tab.name === initialTab) > 0 ? pslTabs.findIndex((tab) => tab.name === initialTab) : 0
    )
    const translateStyle = useAnimatedStyle(() => ({
      transform: [
        {
          translateY:
            scrollY.value <= PSL_HOME_BANNER_HEIGHT - HEADER_HEIGHT
              ? -scrollY.value
              : -(PSL_HOME_BANNER_HEIGHT - (HEADER_HEIGHT))
        }
      ]
    }))

    useEffect(() => {
      if ([0, 1, 2].includes(selectedIndex)) {
        tabScrollRef.current?.scrollToOffset({ animated: true, offset: 0 })
      } else {
        tabScrollRef.current?.scrollToIndex({ index: getScrollToIndex(selectedIndex), animated: true })
      }
    }, [selectedIndex])

    const renderItem = useCallback(
      ({ item, index }: { item: IPSLHomeTabs; index: number }): JSX.Element => {
        const { name, label } = item || {}
        const isFocused = selectedIndex === index

        const onTabPress = (): void => {
          if (!isFocused && !!onPress) {
            onPress(name)
          }
        }

        return <PSLTabItem isSelected={isFocused} onPress={onTabPress} label={label} key={name} />
      },
      [onPress, selectedIndex]
    )

    useEffect(() => {
      scrollY.value = withTiming([0, 1].includes(selectedIndex) ? 0 : PSL_HOME_BANNER_HEIGHT - HEADER_HEIGHT, { duration: 300 })
    }, [scrollY, selectedIndex])

    useImperativeHandle(ref, () => ({ setSelectedIndex }))

    return (
      <Reanimated.View style={[styles.TabViewContainer, translateStyle]}>
        <ReanimatedFlatList
          ref={tabScrollRef}
          data={pslTabs}
          renderItem={renderItem}
          keyExtractor={(item: IPSLHomeTabs) => item.name}
          itemLayoutAnimation={LinearTransition}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          style={styles.ContainerStyle}
          contentContainerStyle={styles.ContentContainerStyle}
        />
      </Reanimated.View>
    )
  })
)
