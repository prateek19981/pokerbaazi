import React, { FunctionComponent, memo } from "react"
import { View } from "react-native"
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
  } = props

  const renderEmptyComponent = () => {
    if (ListEmptyComponent) {
      return (
        <ListEmptyComponent />
      )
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
    loaderComponent || <LoadProgress visible />
  )

  return (
      <>
         {isLoading
           ? <LoaderComponent />
           : <View style={{ height: listHeight, width: listWidth }}>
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
                  estimatedItemSize={estimatedItemSize}
                  ListEmptyComponent={renderEmptyComponent}
                  keyExtractor={keyExtractor}
                  ListFooterComponent={renderFooterComponent}
                  ListHeaderComponent={ListHeaderComponent}
                  ItemSeparatorComponent={ItemSeparatorComponent}
                  contentContainerStyle={contentContainerStyle}
                  onEndReached={onEndReached}
                  onEndReachedThreshold={onEndReachedThreshold}
                  ListHeaderComponentStyle={ListHeaderComponentStyle}
               />
            </View>
         }
      </>
  )

})
