import React, { memo } from 'react'
import { CustomFlatList, LoadProgress, CustomView, GenericErrorLottie, CustomPlotlineWidget } from '@components'
import { PokerTvHeaderCarousal } from '../poker-tv-header-carousal/poker-tv-header-carousal'
import { styles } from '../../poker-tv-home.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerTvSeries } from '../poker-tv-series/poker-tv-series'
import { images } from '@utils'
import { translate } from '@translate'
const ListEmptyComponent = memo(() => {
  return (
    <CustomView style={styles.ErrorContainer}>
      <GenericErrorLottie
        detail={translate(`pokerTv.emptyListMessage`)}
        errorDetailStyle={styles.ErrorDetail}
        lottieSource={images['image_no_missions']}
        isLottie={false}
        isImage={true}
      />
    </CustomView>
  )
})

export const PokerTvMain = observer(() => {
  const keyExtractor = (_, index) => `poker-tv-item-${index}`
  const store = useStores()
  const { pokerTvSectionData, isLoading } = store.PokerTvStore

  const renderItem = ({ item, index }) => {
    switch (item?.sectionType) {
      case 'carousal':
        return <>
          <CustomPlotlineWidget testID={`poker_tv_section_top_1_${item?.sectionId}`}/>
          <CustomPlotlineWidget testID={`poker_tv_section_top_2_${item?.sectionId}`}/>
          <PokerTvHeaderCarousal tab={'poker-tv'} key={index} items={item?.banners} />
          <CustomPlotlineWidget testID={`poker_tv_section_bottom_1_${item?.sectionId}`} />
          <CustomPlotlineWidget testID={`poker_tv_section_bottom_2_${item?.sectionId}`} />
        </>
      case 'series':
        return <>
          <CustomPlotlineWidget testID={`poker_tv_section_top_1_${item?.sectionId}`}/>
          <CustomPlotlineWidget testID={`poker_tv_section_top_2_${item?.sectionId}`} />
          <PokerTvSeries tab={'poker-tv'} item={item} />
          <CustomPlotlineWidget testID={`poker_tv_section_bottom_1_${item?.sectionId}`} />
          <CustomPlotlineWidget testID={`poker_tv_section_bottom_2_${item?.sectionId}`} />
        </>
      default:
        return <></>
    }
  }
  return !isLoading ? (
    <>
      <CustomPlotlineWidget testID={`poker_tv_header_bottom_1`} />
      <CustomPlotlineWidget testID={`poker_tv_header_bottom_2`} />
      <CustomFlatList
        data={pokerTvSectionData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.ListContainerStyle}
        style={styles.FlatList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={ListEmptyComponent}
      />
    </>
  ) : (
    <CustomView style={styles.Loader}>
      <LoadProgress visible={true} />
    </CustomView>
  )
})
