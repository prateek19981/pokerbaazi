import { CustomFastText, CustomTouchableOpacity } from '@components'
import React, { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { FlatList, FlatListProps, StyleProp, TextStyle, ViewStyle } from 'react-native'
import { styles } from './tab-bar.styles'
import { ScreenType } from '@screens'

interface TabItem {
  name: 'VideosSeries' | 'ShortsSeries'
  label: string
  component: ScreenType
  props: ObjectType
}

interface TabBarTabsProps {
  groupType: 'category' | 'player'| 'tag'
  tabs: TabItem[]
  onPressTab?: (name: 'VideosSeries' | 'ShortsSeries') => void
}

export interface TabBarTabsRef {
  setSelectedIndex: React.Dispatch<React.SetStateAction<number>>
}

export const TabBarTabs = forwardRef<TabBarTabsRef, TabBarTabsProps>(
  ({ tabs, onPressTab, groupType }, ref) => {
    const tabScrollRef = useRef<FlatList<TabItem>>(null)
    const [selectedIndex, setSelectedIndex] = useState<number>(0)

    const renderItem: FlatListProps<TabItem>['renderItem'] = useCallback(
      ({ item, index }) => {
        const { name, label } = item
        const isFocused = selectedIndex === index

        const onTabPress = (): void => {
          if (!isFocused && !!onPressTab) {
            onPressTab(name)
          }
        }
        const testID = groupType ? `series-group-${groupType}-${label}` : `${label}`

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
      [onPressTab, selectedIndex]
    )

    useImperativeHandle(ref, () => ({ setSelectedIndex }))

    return (
      <FlatList
        scrollEnabled={false}
        bounces={false}
        ref={tabScrollRef}
        horizontal
        data={tabs}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        style={styles.Container}
      />
    )
  }
)
