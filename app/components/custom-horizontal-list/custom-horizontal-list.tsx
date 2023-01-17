import React, { useRef } from 'react'
import { Animated, View } from 'react-native'

import { CustomScrollBar } from '@components'
import { CustomHorizontalListProps } from './custom-horizontal-list.props'

const CustomHorizontalListComponent = (props: CustomHorizontalListProps) => {

  const { showIndicator = true, containerStyle, onScroll, ...rest } = props

  const indicator = useRef(new Animated.Value(0)).current
  const wholeWidth = useRef(new Animated.Value(0)).current
  const visibleWidth = useRef(new Animated.Value(0)).current

  return (
    <View style={containerStyle}>
      <Animated.FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={showIndicator && ((width) => { wholeWidth.setValue(width) })}
        onLayout={showIndicator && (({ nativeEvent: { layout: { width } } }) => { visibleWidth.setValue(width) })}
        scrollEventThrottle={16}
        onScroll={showIndicator && Animated.event([{ nativeEvent: { contentOffset: { x: indicator } } }], { useNativeDriver: true, listener: onScroll })}
        {...rest}
      />
      {
        showIndicator && (
          <CustomScrollBar
            indicator={indicator}
            visibleWidth={visibleWidth}
            wholeWidth={wholeWidth}
            containerWidth={50}
            indicatorWidth={15}
          />
        )
      }
    </View>
  )
}

export const CustomHorizontalList = React.memo(CustomHorizontalListComponent)
