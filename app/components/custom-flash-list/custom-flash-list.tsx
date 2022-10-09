import React, { FunctionComponent, memo } from "react"
import { View } from 'react-native'
import { FlashList } from "@shopify/flash-list"

import { images, Device } from "@utils"

import { GenericErrorLottie } from "../generic-error-lottie"
import { LoadProgress } from "../load-progress"

import { CustomFlashListProps } from "./custom-flash-list.props"
import { styles } from './custom-flash-list.styles'

const width = Device.screenWidth

export const CustomFlashList: FunctionComponent<CustomFlashListProps> = memo((props: CustomFlashListProps) => {

  const {
    data,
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
    stickyHeaderIndices,
    refreshControl,
    extraData
  } = props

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

  const LoaderComponent = () => (
    loaderComponent || <LoadProgress absoluteCenter={true} visible={true} />
  )

  return (
    <>
      <View style={{ height: listHeight, width: listWidth }}>
        <FlashList
          refreshing={isRefreshing}
          data={data}
          renderItem={renderItem}
          onRefresh={onRefresh}
          refreshControl={refreshControl}
          estimatedItemSize={estimatedItemSize}
          ListEmptyComponent={isLoading ? null : renderEmptyComponent}
          keyExtractor={keyExtractor}
          ListFooterComponent={renderFooterComponent}
          ListHeaderComponent={ListHeaderComponent}
          StickyHeaderComponent={StickyHeaderComponent}
          ItemSeparatorComponent={ItemSeparatorComponent}
          contentContainerStyle={contentContainerStyle}
          onEndReached={onEndReached}
          onEndReachedThreshold={onEndReachedThreshold}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          stickyHeaderIndices={stickyHeaderIndices}
          extraData={extraData}
        />
      </View>
      {isLoading ? <LoaderComponent /> : null}
    </>
  )

})
