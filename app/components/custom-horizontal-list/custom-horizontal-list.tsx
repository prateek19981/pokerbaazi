import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { FlatListProps, View, ViewStyle } from 'react-native'
import Reanimated, { runOnJS, useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'

import { CustomScrollBar } from '@components'
import { FlatList } from 'react-native-gesture-handler'

export interface CustomHorizontalListProps extends FlatListProps<any> {
  data: any[]
  showIndicator?: boolean
  containerStyle?: ViewStyle | ViewStyle[]
  onScroll?: FunctionType
  indicatorBackgroundColor?: string
}

const ReanimatedFlatList = Reanimated.createAnimatedComponent(FlatList)

const CustomHorizontalListComponent = forwardRef((props: CustomHorizontalListProps, ref) => {

  const { showIndicator = true, containerStyle, onScroll, indicatorBackgroundColor, ...rest } = props

  const flatListRef = useRef(null)

  const indicator = useSharedValue(0, true)
  const wholeWidth = useSharedValue(0, true)
  const visibleWidth = useSharedValue(0, true)

  const scrollToOffset = (offset: number) => {
    flatListRef.current?.scrollToOffset({ offset, animated: true })
  }

  const onScrollListener = useAnimatedScrollHandler((event) => {
    indicator.value = event.contentOffset.x
    onScroll && runOnJS(onScroll)(event)
  })

  useImperativeHandle(ref, () => ({ scrollToOffset }))

  return (
    <View style={containerStyle}>
      <ReanimatedFlatList
        ref={flatListRef}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={showIndicator && ((width) => { wholeWidth.value = width })}
        onLayout={showIndicator && (({ nativeEvent: { layout: { width } } }) => { visibleWidth.value = width })}
        scrollEventThrottle={showIndicator ? 16 : null}
        onScroll={showIndicator && onScrollListener}
        {...rest}
      />
      {
        showIndicator && (
          <CustomScrollBar
            backgroundColor={indicatorBackgroundColor}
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
