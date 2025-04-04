import { CustomFastText, CustomTouchableOpacity } from '@components'
import { POKER_TV_SERIES_LISTING_TABS } from '@constants'
import React, { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { FlatList, FlatListProps, StyleProp, TextStyle, ViewStyle } from 'react-native'
import { styles } from './tab-bar.styles'
import { ScreenType } from '@screens'

export type TabItem = { name: 'VideosSeries'; label: 'Videos' } | { name: 'ShortsSeries'; label: 'Bytes' }

interface TabBarTabsProps {
  groupType: 'category' | 'player' | 'tag'
  tabs: TabItem[]
  onPressTab?: (i: number) => void
  selectedIndex: number
}

export const TabBarTabs: React.FC< TabBarTabsProps> = ({ tabs, onPressTab, groupType, selectedIndex }) => {
  const renderItem: FlatListProps<TabItem>['renderItem'] = useCallback(
    ({ item, index }) => {
      const { label } = item
      const testID = groupType ? `series-group-${groupType}-${label}` : `${label}`
      const isFocused = selectedIndex === index

      const onTabPress = (): void => {
        if (!isFocused && !!onPressTab) {
          onPressTab(index)
        }
      }

      return (
        <CustomTouchableOpacity
          testID={testID}
          onPress={onTabPress}
          style={[styles.TabBarButton, isFocused && styles.TabBarButtonFocused] as StyleProp<ViewStyle>}
        >
          <CustomFastText style={[styles.TabLabel, isFocused && styles.TabLabelFocused] as StyleProp<TextStyle>} >
            {label}
          </CustomFastText>
        </CustomTouchableOpacity>
      )
    },
    [onPressTab, selectedIndex, groupType]
  )
  return (
    <FlatList
      bounces={false}
      scrollEnabled={false}
      horizontal
      data={tabs}
      renderItem={renderItem}
      showsHorizontalScrollIndicator={false}
      style={styles.Container}
    />
  )
}
