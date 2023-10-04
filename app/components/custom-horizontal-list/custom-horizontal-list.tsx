import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { Animated, View } from 'react-native'

import { CustomScrollBar } from '@components'
import { CustomHorizontalListProps } from './custom-horizontal-list.props'

const CustomHorizontalListComponent = forwardRef((props: CustomHorizontalListProps, ref) => {

  const { showIndicator = true, containerStyle, onScroll, ...rest } = props

  const flatlistRef = useRef()

  const indicator = useRef(new Animated.Value(0)).current
  const wholeWidth = useRef(new Animated.Value(0)).current
  const visibleWidth = useRef(new Animated.Value(0)).current

  const scrollToOffset = (offset) => {
    flatlistRef.current?.scrollToOffset({ offset, animated: true })
  }

  useImperativeHandle(ref, () => ({ scrollToOffset }))

  return (
    <View style={containerStyle}>
      <Animated.FlatList
        ref={flatlistRef}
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
})

export const CustomHorizontalList = React.memo(CustomHorizontalListComponent)
