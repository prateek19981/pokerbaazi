import React, { useCallback, useRef } from 'react'
import { Animated, FlatList, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'

import { flatListStyles as styles } from './animated-flat-list.styles'
import { EmptyListComponent } from './animated-flat-list-empty-component'
import { AnimatedFlatListProps } from './animated-flat-list.props'
import { useAnimatedList } from './use-animated-list'

const FlatListRN = Animated.createAnimatedComponent(FlatList)

const _keyExtractor = (item) => item.id

export const AnimatedFlatList = ({
                                   data,
                                   keyExtractor = _keyExtractor,
                                   renderItem,
                                   onScroll,
                                   shouldAnimate = true,
                                   isEmptyList = false,
                                   itemHeight,
                                   layoutMargin = 0,
                                   ListEmptyComponent,
                                   scrollPosition,
                                   scrollEnabled,
                                   ...props
                                 }: AnimatedFlatListProps) => {
  const y = useRef(0)
  const layoutHeight = useRef(0)

  const {
    getItemAnimatedStyle,
    isAnimating,
    animatedData,
  } = useAnimatedList(data, {
    layoutHeight: layoutHeight.current - layoutMargin,
    height: itemHeight,
    shouldAnimate,
    offsetY: y.current,
  })

  const _renderListItem = useCallback(({ item, index, ...rest }) => {
    const element = renderItem({ item, index, ...rest })
    const { translateY, translateX, opacity } = getItemAnimatedStyle(item, index)

    return (
      <Animated.View
        style={{ transform: [{ translateX }, { translateY }], opacity }}
      >
        {element}
      </Animated.View>
    )
  }, [getItemAnimatedStyle, renderItem])

  const onScrollListener = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    y.current = e.nativeEvent.contentOffset.y
    onScroll && onScroll(e)
  }

  const _onScroll = scrollPosition
    ? Animated.event([
      { nativeEvent: { contentOffset: { y: scrollPosition } } },
    ], {
      listener: onScrollListener,
      useNativeDriver: true,
    })
    : onScrollListener

  const getItemLayout = useCallback((data, index) => ({
    length: itemHeight, offset: itemHeight * index, index,
  }), [itemHeight])

  const onLayout = ({ nativeEvent: { layout: { height } } }) => {
    layoutHeight.current = height
  }

  return (
    <View style={styles.Wrapper} onLayout={onLayout}>
      <FlatListRN
        // ref={ref}
        data={animatedData}
        bounces={true}
        overScrollMode={'always'}
        getItemLayout={getItemLayout}
        onScroll={_onScroll}
        renderItem={_renderListItem}
        initialNumToRender={14}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={20}
        windowSize={50}
        removeClippedSubviews={false}
        keyExtractor={keyExtractor}
        {...props}
        scrollEnabled={!isAnimating && scrollEnabled}
      />
      {!!ListEmptyComponent && (
        <EmptyListComponent
          isVisible={isEmptyList}
        >
          {ListEmptyComponent}
        </EmptyListComponent>
      )}
    </View>
  )
}
