import React, { FunctionComponent, memo, useMemo, useRef, useState } from 'react'
import { RefreshControl, View } from 'react-native'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import { translate } from '@translate'
import { Device, images } from '@utils'

import { GenericErrorLottie } from '../generic-error-lottie/generic-error-lottie'
import { LoadProgress } from '../load-progress/load-progress'

import { RecyclerViewProps } from './recycler-view.props'

export const RecyclerView: FunctionComponent<RecyclerViewProps> = memo((props: RecyclerViewProps) => {

  const {
    data,
    renderItem,
    rowComparator,
    layoutProvider,
    itemHeight = Device.windowHeight,
    itemWidth = Device.windowWidth,
    isRefreshing = false,
    onRefresh,
    isLoading = false,
    LoaderComponent,
    ListEmptyComponent,
    ListHeaderComponent,
    ListFooterComponent,
  } = props

  const [listLoaded, setListLoaded] = useState(false)
  const dataProvider = useRef(new DataProvider(rowComparator || ((r1, r2) => r1 !== r2))).current
  const rowRenderer = useRef((type, item, index) => renderItem({ type, item, index })).current

  const defaultLayoutProvider = useMemo(() => new LayoutProvider(
    (index) => index,
    (type, dim) => {
      dim.width = itemWidth
      dim.height = itemHeight
    }), [data])

  const scrollViewProps: any = {}

  if (onRefresh) {
    scrollViewProps.refreshControl = (<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />)
    scrollViewProps.onLayout = () => setListLoaded(true)
  }

  const renderEmptyComponent = () => {
    if (ListEmptyComponent) {
      return (
        <ListEmptyComponent/>
      )
    } else {
      return (
        <GenericErrorLottie
          title={translate(`emptyStateMessages.noTournamentsAvailableHeading`)}
          detail={translate(`emptyStateMessages.noTournamentsAvailableText`)}
          lottieSource={images['image_no_results']}
          isLottie={false}
          isImage={true}
        />
      )
    }
  }

  return (
    <>
      {
        data?.length
          ? <RecyclerListView
            layoutProvider={layoutProvider || defaultLayoutProvider}
            dataProvider={dataProvider.cloneWithRows(data)}
            scrollViewProps={scrollViewProps}
            rowRenderer={rowRenderer}
            renderFooter={ListFooterComponent}
          />
          : isLoading
            ? <LoadProgress visible={true}/>
            : renderEmptyComponent()
      }
    </>
  )
})

export * from 'recyclerlistview'
