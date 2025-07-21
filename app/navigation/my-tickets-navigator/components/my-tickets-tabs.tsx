import React, { forwardRef, Ref, useEffect, useImperativeHandle, useState } from 'react'
import {  StyleSheet, ViewStyle, LayoutChangeEvent } from 'react-native'
import Reanimated, {
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming
} from 'react-native-reanimated'
import { CustomFastText, CustomTouchableOpacity } from '@components'
import { colors, fonts } from '@theme'
import { IMyTicketsTabs } from '../my-tickets-navigator'
import { HEADER_HEIGHT, MY_TICKETS_MAX_BAR_HEIGHT, MyTicketsTabName } from '@constants'
import { TextStyle } from 'react-native'
import { observer } from 'mobx-react-lite'

const TAB_BAR_HEIGHT = 44
const UNDERLINE_HEIGHT = 4

export interface IMyTicketsTabsRef {
  setSelectedIndex: (index: number) => void
}

export interface IMyTicketsTabsProps {
  onPress?: (routeName: MyTicketsTabName) => void
  scrollY: SharedValue<number>
  initialTab: MyTicketsTabName
  tabs: IMyTicketsTabs[]
}

const styles = StyleSheet.create({
  TabsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    position: 'absolute',
    top: MY_TICKETS_MAX_BAR_HEIGHT,
    height: TAB_BAR_HEIGHT,
    left: 0,
    right: 0,
    zIndex: 2,
    elevation: 2,
    shadowOffset: {
      width: 0,
      height: 1
    },
    shadowColor: colors.palette.gray,
    shadowRadius: 4,
    shadowOpacity: 0.4
  } as ViewStyle,

  TabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TabText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 16.
  } as TextStyle,

  ActiveTabText: {
    fontFamily: fonts.semibold
  } as TextStyle,

  underline: {
    position: 'absolute',
    bottom: 0,
    height: UNDERLINE_HEIGHT,
    backgroundColor: colors.tabBarActiveTextColor,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    left: 44
  } as ViewStyle
})

export const MyTicketTabs = observer(forwardRef((props: IMyTicketsTabsProps, ref: Ref<IMyTicketsTabsRef>) => {
  const { onPress, initialTab, scrollY, tabs } = props
  const [selectedIndex, setSelectedIndex] = useState(
    tabs.findIndex(t => t.name === initialTab) || 0
  )
  const [tabWidth, setTabWidth] = useState(0)

  const underlineTranslateX = useSharedValue(0)

  const translateStyle = useAnimatedStyle(() => {
    const clampedScroll = Math.min(Math.max(scrollY.value, 0), MY_TICKETS_MAX_BAR_HEIGHT - HEADER_HEIGHT)

    return {
      transform: [
        { translateY: -clampedScroll }
      ]
    }
  })

  const underlineStyle = useAnimatedStyle(() => ({
    width: tabWidth,
    transform: [{ translateX: underlineTranslateX.value }]
  }))

  useImperativeHandle(ref, () => ({ setSelectedIndex }))

  const onLayout = (e: LayoutChangeEvent): void => {
    const width = e.nativeEvent.layout.width
    setTabWidth(width * 0.57 / tabs.length)
    underlineTranslateX.value = selectedIndex * (width / tabs.length)
  }

  useEffect(() => {
    if (tabWidth > 0) {
      underlineTranslateX.value = withTiming(selectedIndex * (tabWidth / 0.57))
    }
  }, [selectedIndex, tabWidth])

  return (
    <Reanimated.View style={[styles.TabsContainer, translateStyle]} onLayout={onLayout}>
      {tabs.map((tab, index) => {
        const { name, label } = tab || {}
        const isFocused = selectedIndex === index

        const onTabPress = (): void => {
          if (!isFocused && !!onPress) {
            onPress?.(name)
            underlineTranslateX.value = withDelay(
              400,
              withTiming(index * (tabWidth / 0.57))
            )
          }
        }
        return (
          <CustomTouchableOpacity
            key={tab.name}
            onPress={onTabPress}
            style={styles.TabItem}>

            <CustomFastText style={[styles.TabText, isFocused ? styles.ActiveTabText : {}]}>
              {label}
            </CustomFastText>
          </CustomTouchableOpacity>
        )
      }) }
      <Reanimated.View style={[styles.underline, underlineStyle]} />
    </Reanimated.View>
  )
}))
