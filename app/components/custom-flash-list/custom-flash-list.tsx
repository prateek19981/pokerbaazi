import React, { FunctionComponent, memo, forwardRef, useImperativeHandle, useEffect } from "react"
import { View } from 'react-native'
import { FlashList } from "@shopify/flash-list"
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { images, Device } from "@utils"

import { GenericErrorLottie } from "../generic-error-lottie"
import { LoadProgress } from "../load-progress"

import { CustomFlashListProps } from "./custom-flash-list.props"
import { styles } from './custom-flash-list.styles'

const width = Device.screenWidth

export const CustomFlashList: FunctionComponent<CustomFlashListProps> = forwardRef((props, ref) => {

  const {
    data,
    style,
    isLoading = false,
    listHeight = '100%',
    listWidth = width,
    isRefreshing = false,
    onRefresh,
    renderItem,
    estimatedItemSize = 50,
    keyExtractor,
    ItemSeparatorComponent,
    ListEmptyComponent,
    ListHeaderComponent,
    StickyHeaderComponent,
    ListFooterComponent,
    loaderComponent,
    contentContainerStyle,
    onEndReached,
    onEndReachedThreshold,
    emptyListTitle,
    emptyListMessage,
    bounces,
    overScrollMode,
    scrollEnabled,
    scrollEventThrottle,
    onLoad,
    extraData,
    ListHeaderComponentStyle,
    stickyHeaderIndices,
    refreshControl,
  } = props

  const visibility = useSharedValue(isLoading ? 1 : 0)

  const renderEmptyComponent = () => {
    if (ListEmptyComponent) {
      return (<ListEmptyComponent />)
    } else {
      return (
        <View style={styles.FlashListEmptyView}>
          <GenericErrorLottie
            title={emptyListTitle}
            detail={emptyListMessage}
            lottieSource={images.image_no_results}
            isLottie={false}
            isImage={true}
          />
        </View>
      )
    }
  }

  const renderFooterComponent = () => {
    if (ListFooterComponent) {
      return <ListFooterComponent />
    } else {
      return (
         <View style={styles.FlashListFooterView} />
      )
    }
  }

  useEffect(() => {
    const value = isLoading ? 1 : 0
    if (value !== visibility.value) {
      visibility.value = value
    }
  }, [isLoading])

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: 1 - visibility.value,
    }
  })

  const loaderStyle = useAnimatedStyle(() => {
    return {
      opacity: visibility.value,
    }
  })

  useImperativeHandle(ref, () => ({
    show: () => {
      visibility.value = 1
    },
    hide: () => {
      visibility.value = 0
    },
  }))

  const LoaderComponent = () => (
    loaderComponent || <LoadProgress absoluteCenter={true} visible={true} />
  )

  return (
      <>
        <Reanimated.View style={[containerStyle, { height: listHeight, width: listWidth }]} >
          <FlashList
            style={style}
            scrollEventThrottle={scrollEventThrottle}
            scrollEnabled={scrollEnabled}
            overScrollMode={overScrollMode}
            bounces={bounces}
            refreshing={isRefreshing}
            onLoad={onLoad}
            data={data}
            extraData={extraData}
            renderItem={renderItem}
            onRefresh={onRefresh}
            refreshControl={refreshControl}estimatedItemSize={estimatedItemSize}
            ListEmptyComponent={isLoading ? null : renderEmptyComponent}
            keyExtractor={keyExtractor}
            ListFooterComponent={renderFooterComponent}
            ListHeaderComponent={ListHeaderComponent}StickyHeaderComponent={StickyHeaderComponent}
            ItemSeparatorComponent={ItemSeparatorComponent}
            contentContainerStyle={contentContainerStyle}
            onEndReached={onEndReached}
            onEndReachedThreshold={onEndReachedThreshold}
            ListHeaderComponentStyle={ListHeaderComponentStyle}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}stickyHeaderIndices={stickyHeaderIndices}
          />
        </Reanimated.View>
        <Reanimated.View style={[loaderStyle, styles.FlashListLoaderView]} pointerEvents={'none'}>
          <LoaderComponent />
        </Reanimated.View>
    </>
  )
})
