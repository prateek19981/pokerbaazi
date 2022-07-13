import React, { FunctionComponent, memo } from "react";
import { Dimensions, View } from "react-native";
import { images } from "@utils";

import { GenericErrorLottie } from "../generic-error-lottie";
import { LoadProgress } from "../load-progress";

import { FlashList } from "@shopify/flash-list";
import { CustomFlashlistProps } from "./custom-flashlist.props";
import { styles } from './custom-flashlist.styles'

const width = Dimensions.get('window').width

export const CustomFlashlist: FunctionComponent<CustomFlashlistProps> = memo( ( props: CustomFlashlistProps ) => {
   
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
      ListFooterComponent,
      contentContainerStyle,
      onEndReached,
      onEndReachedThreshold,
      emptyListTitle,
      emptyListMessage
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

   return (
      <>
         {isLoading
            ? <LoadProgress visible />
            : <View style={{ height: listHeight, width: listWidth }}>
               <FlashList
                  refreshing={isRefreshing}
                  data={data}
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
               />
            </View>
         }
      </>
   )

})