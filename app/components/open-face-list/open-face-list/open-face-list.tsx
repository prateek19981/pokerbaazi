import React, { memo, useCallback, useMemo } from 'react'

import {
  CustomPlotlineWidget,
  CustomShimmerPlaceholder,
  GenericErrorLottie,
  LoadProgress,
  OpenFacePracticeList,
  ReanimatedFlatList,
  TinyCarouselReanimated
} from '@components'
import { countOccurrencesArray, images, insertPlotlineWidgets } from '@utils'
import { translate } from '@translate'
import { FadeInDown } from 'react-native-reanimated'

import { OpenFaceItem } from '../open-face-item/open-face-item'
import { styles } from './open-face-list.styles'
import { GAME_LIST_TYPE, PLOTLINE_WIDGET_TYPE } from '@constants'
import { config } from '@config'
import { useStores } from '@models'

export interface OpenFaceListProps {
  isLoading: boolean
  isRefreshing: boolean
  list: OFCGameGroupType[]
  onRefresh: any
  onItemPress: any
  openTablesConfigIds?: any
  banners: any
}

const EmptyComponent = () => (
  <GenericErrorLottie
    detail={translate(`emptyStateMessages.noGamesAvailable`)}
    lottieSource={images['image_no_results']}
    isLottie={false}
    isImage={true}
  />
)

const keyExtractor = (item: OFCGameGroupType) => `ofc-item-${item.pointValue || item.testID}-${item.fantasyGroupId}`

const Loader = () => (
  config.ENABLE_SHIMMER_PLACEHOLDER
    ? <CustomShimmerPlaceholder
      count={7}
      style={styles.ShimmerPlaceholder}
      containerStyle={styles.ShimmerPlaceholderContainer}
      incrementalDelay={0}
      duration={1500}
    />
    : <LoadProgress visible={true} />
)

export const countOFCOccurrences = (openTablesConfigIds: any, item: OFCGameGroupType) => {
  return openTablesConfigIds ? countOccurrencesArray(openTablesConfigIds, item.tableIds) : 0
}

const OpenFaceComponent: React.FunctionComponent<OpenFaceListProps> = (props) => {
  const { isLoading, list = [], onRefresh, onItemPress, isRefreshing, openTablesConfigIds, banners } = props

  const store = useStores()
  const { plotlineWidgetConfig = {} } = store.AppStaticConfigStore.plotlineConfig
  const { ofcListWidgets = [0, 1] } = plotlineWidgetConfig

  const data = useMemo(() => {
    const mergedData = [...list]
    if (ofcListWidgets.length && mergedData?.length) {
      return insertPlotlineWidgets(mergedData, ofcListWidgets, GAME_LIST_TYPE.OPEN_FACE)
    }
    return mergedData
  }, [list])

  const HeaderComponent = useMemo(() => {
    return (
      <>
        {banners ? <TinyCarouselReanimated items={banners} from={GAME_LIST_TYPE.OPEN_FACE} showHowToPlay={false} showLb={false} /> : null}
        <OpenFacePracticeList listType={GAME_LIST_TYPE.OPEN_FACE}/>
      </>
    )
  }, [banners])

  const renderItem = useCallback(({ item }) => {
    if (item.itemType === PLOTLINE_WIDGET_TYPE) {
      return <CustomPlotlineWidget testID={item.testID}/>
    }
    return <OpenFaceItem item={item} onPress={onItemPress} activeTableCount={openTablesConfigIds ? countOFCOccurrences(openTablesConfigIds, item) : 0} />
  }, [openTablesConfigIds?.length])

  return (
    <>
      {
        (isLoading && !isRefreshing)
          ? <Loader />
          : <ReanimatedFlatList
              data={data}
              renderItem={renderItem}
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              keyExtractor={keyExtractor}
              ListEmptyComponent={EmptyComponent}
              ListHeaderComponent={HeaderComponent as any}
              scrollEventThrottle={16}
              contentContainerStyle={styles.FlatList}
              showsVerticalScrollIndicator={false}
              entering={FadeInDown}
            />
      }
    </>
  )
}

export const OpenFaceList = memo(OpenFaceComponent)
