import { CustomFastText, CustomTouchableOpacity, ReanimatedFlatList } from '@components'
import {
  ITourneyDetailsV3Tabs,
  TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT,
  TOURNEY_DETAILS_TAB_INNER_HEIGHT,
  TOURNEY_DETAILS_TAB_OUTER_HEIGHT,
  HEADER_HEIGHT,
  TourneyDetailsTabName
} from '@constants'
import { colors, fonts } from '@theme'
import React, { forwardRef, JSX, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { FlatList, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import Reanimated, {
  LinearTransition,
  SharedValue,
  useAnimatedStyle,
  withTiming
} from 'react-native-reanimated'

const styles = StyleSheet.create({
  TabViewContainer: {
    position: 'absolute',
    top: HEADER_HEIGHT + TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT,
    left: 0,
    right: 0
  } as ViewStyle,

  ContainerStyle: {
    flexGrow: 0
  } as ViewStyle,

  ContentContainerStyle: {
    paddingHorizontal: 16,
    height: TOURNEY_DETAILS_TAB_OUTER_HEIGHT,
    alignItems: 'center'
  } as ViewStyle,

  TabBarButton: {
    backgroundColor: colors.palette.white12,
    paddingHorizontal: 8,
    borderRadius: 8,
    minWidth: 80,
    marginRight: 8,
    height: TOURNEY_DETAILS_TAB_INNER_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center'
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
  tourneyTabs: ITourneyDetailsV3Tabs[]
  onPress?: (routeName: TourneyDetailsTabName) => void
  scrollY: SharedValue<number>
  initialTab: TourneyDetailsTabName
}

export const TabBarTabs = memo(forwardRef((props: ITabBarTabsProps, ref: Ref<ITabBarTabsRef>) => {
  const { tourneyTabs, onPress, scrollY, initialTab } = props

  const tabScrollRef = useRef<FlatList | null>(null)
  const [selectedIndex, setSelectedIndex] = useState<number>(
    tourneyTabs?.findIndex((tab) => tab.name === initialTab) > 0
      ? tourneyTabs.findIndex((tab) => tab.name === initialTab)
      : 0
  )

  const translateStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -scrollY.value }]
  }))

  const renderItem = useCallback(({ item, index }: { item: ITourneyDetailsV3Tabs; index: number }): JSX.Element => {
    const { name, label } = item || {}
    const isFocused = selectedIndex === index

    const onTabPress = (): void => {
      if (!isFocused && !!onPress) {
        onPress(name)
      }
    }

    return (
      <CustomTouchableOpacity onPress={onTabPress} style={[styles.TabBarButton, isFocused ? styles.TabBarButtonSelected : {}]}>
        <CustomFastText style={[styles.TabBarButtonText, isFocused ? styles.TabBarButtonTextSelected : {}]}>{label}</CustomFastText>
      </CustomTouchableOpacity>
    )
  }, [onPress, selectedIndex])

  useEffect(() => {
    scrollY.value = withTiming(
      selectedIndex === 0 ? 0 : TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT,
      { duration: 300 }
    )
    if ([0, 1, 2].includes(selectedIndex)) {
      tabScrollRef.current?.scrollToOffset({ animated: true, offset: 0 })
    } else {
      tabScrollRef.current?.scrollToIndex({ index: getScrollToIndex(selectedIndex), animated: true })
    }
  }, [selectedIndex])

  useImperativeHandle(ref, () => ({ setSelectedIndex }))

  return (
    <Reanimated.View style={[styles.TabViewContainer, translateStyle]}>
      <ReanimatedFlatList
        ref={tabScrollRef}
        data={tourneyTabs}
        renderItem={renderItem}
        keyExtractor={(item: ITourneyDetailsV3Tabs) => item.name}
        itemLayoutAnimation={LinearTransition}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        style={styles.ContainerStyle}
        contentContainerStyle={styles.ContentContainerStyle}
      />
    </Reanimated.View>
  )
}))
