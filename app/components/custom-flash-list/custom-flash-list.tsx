import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'
import { images, Device } from '@utils'
import { GenericErrorLottie } from '../generic-error-lottie'
import { LoadProgress } from '../load-progress'
import { CustomFlashListProps } from './custom-flash-list.props'
import { styles } from './custom-flash-list.styles'
import { FlashList } from '@shopify/flash-list'

const width = Device.screenWidth

export const CustomFlashList: FunctionComponent<CustomFlashListProps> = memo((props: CustomFlashListProps) => {
  const {
    data,
    isLoading = false,
    listHeight = '100%',
    listWidth = width,
    isRefreshing = false,
    refreshControl,
    onRefresh,
    renderItem,
    forwardedRef = null,
    estimatedItemSize = 50,
    keyExtractor,
    ItemSeparatorComponent,
    ListEmptyComponent,
    ListHeaderComponent,
    ListFooterComponent,
    loaderComponent,
    contentContainerStyle,
    containerStyle,
    onEndReached,
    onScroll,
    onEndReachedThreshold,
    emptyListTitle,
    emptyListMessage,
    showsVerticalScrollIndicator = false,
    showsHorizontalScrollIndicator = false,
    scrollEventThrottle = 16,
    stickyHeaderIndices,
    initialScrollIndex,
    onLayout,
    keyboardShouldPersistTaps = 'never',
    onViewableItemsChanged,
    extraData,
  } = props

  const renderEmptyComponent = () => {
    if (ListEmptyComponent) {
      return <ListEmptyComponent />
    } else {
      return (
        <View style={styles.FlashListEmptyView}>
          <GenericErrorLottie
            title={emptyListTitle}
            detail={emptyListMessage}
            lottieSource={images['image_no_results']}
            isLottie={false}
            isImage
          />
        </View>
      )
    }
  }

  const DefaultFooterComponent = () => <View style={styles.FlashListFooterView} />

  const LoaderComponent = () => loaderComponent || <LoadProgress absoluteCenter={true} visible />

  return (
    <>
      <View onLayout={onLayout} style={[{ height: listHeight, width: listWidth }, containerStyle]}>
        <FlashList
          ref={forwardedRef}
          refreshing={isRefreshing}
          data={data}
          renderItem={renderItem}
          onRefresh={onRefresh}
          refreshControl={refreshControl}
          estimatedItemSize={estimatedItemSize}
          ListEmptyComponent={isLoading ? null : renderEmptyComponent}
          keyExtractor={keyExtractor}
          ListFooterComponent={ListFooterComponent || DefaultFooterComponent}
          ListHeaderComponent={ListHeaderComponent}
          ItemSeparatorComponent={ItemSeparatorComponent}
          contentContainerStyle={contentContainerStyle}
          onEndReached={onEndReached}
          onScroll={onScroll}
          scrollEventThrottle={scrollEventThrottle}
          onEndReachedThreshold={onEndReachedThreshold}
          showsVerticalScrollIndicator={showsVerticalScrollIndicator}
          showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
          stickyHeaderIndices={stickyHeaderIndices}
          initialScrollIndex={initialScrollIndex}
          keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          onViewableItemsChanged={onViewableItemsChanged}
          extraData={extraData}
        />
      </View>
      {isLoading ? <LoaderComponent /> : null}
    </>
  )
})
