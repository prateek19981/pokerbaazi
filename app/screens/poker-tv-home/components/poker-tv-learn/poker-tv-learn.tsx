import React, { memo, useCallback, useRef, useState } from 'react'
import { CustomImage, CustomPlotlineWidget, CustomPressable, CustomText, CustomView, GenericErrorLottie, LoadProgress } from '@components'
import { PokerTvHeaderCarousal } from '../poker-tv-header-carousal/poker-tv-header-carousal'
import { styles } from '../../poker-tv-home.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerTvSeries } from '../poker-tv-series/poker-tv-series'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { AppLanguage } from '../../../../models/app-state'
import { POKER_TV_TABS } from '@constants'
import { useFocusEffect } from '@react-navigation/native'
import { FlatList } from 'react-native-gesture-handler'
import { RefreshControl } from 'react-native'
import { colors } from '@theme'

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

const TranslateButton = memo(({ appLanguage, onPress }: { onPress: FunctionType, appLanguage: AppLanguage }) => (
  <CustomView testID={'learn-translate-button'} style={styles.TranslateContainer}>
    <CustomPressable style={styles.TranslateButtonContainer} onPress={onPress}>
      <CustomText style={styles.TranslateText}>{translate(appLanguage === AppLanguage.ENGLISH ? 'pokerTv.translateToHindi' : 'pokerTv.translateToEnglish')}</CustomText>
      <CustomImage source={images[appLanguage === AppLanguage.ENGLISH ? 'image_translate_english' : 'image_translate_hindi']} height={20} width={20} />
    </CustomPressable>
  </CustomView>
))

export interface PokerTvLearnInterface {
  route: {
    params: {
      getHomeScreenData: FunctionType
    }
  }
}

export const PokerTvLearn = observer((props: PokerTvLearnInterface) => {
  const keyExtractor = (_: any, index: number) => `poker-tv-learn-item-${index}`
  const store = useStores()
  const { learnSectionData } = store.PokerTvStore
  const { appLanguage } = store.AppStateStore

  const { getHomeScreenData } = props.route.params
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)

  const onPressTranslate = () => {
    trackEventCleverTap(TRACK_EVENTS.LANG_CHANGED_POKER_TV, store.AuthStore, {
      lang: appLanguage,
      screen_name: 'learn'
    })
    store.AppStateStore.toggleAppLanguage()
  }

  const renderItem = ({ item, index }) => {
    switch (item?.sectionType) {
      case 'carousal':
        return <>
          <CustomPlotlineWidget testID={`learn_section_top_1_${item?.sectionId}`}/>
          <CustomPlotlineWidget testID={`learn_section_top_2_${item?.sectionId}`}/>
          <PokerTvHeaderCarousal tab={POKER_TV_TABS.learn.name} key={index} items={item?.banners} />
          <CustomPlotlineWidget testID={`learn_section_bottom_1_${item?.sectionId}`}/>
          <CustomPlotlineWidget testID={`learn_section_bottom_2_${item?.sectionId}`}/>
        </>
      case 'series':
        return <>
          <CustomPlotlineWidget testID={`learn_section_top_1_${item?.sectionId}`}/>
          <CustomPlotlineWidget testID={`learn_section_top_2_${item?.sectionId}`}/>
          <PokerTvSeries tab={POKER_TV_TABS.learn.name} item={item} />
          <CustomPlotlineWidget testID={`learn_section_bottom_1_${item?.sectionId}`}/>
          <CustomPlotlineWidget testID={`learn_section_bottom_2_${item?.sectionId}`}/>
        </>
      default:
        return <></>
    }
  }

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await getHomeScreenData('learn')
    setRefreshing(false)
  }).current

  useFocusEffect(
    useCallback(() => {
      (async () => {
        !isInitialDataFetched.current && setLoading(true)
        await getHomeScreenData('learn')
        isInitialDataFetched.current = true
        setLoading(false)
      })()
    }, [])
  )

  return !isLoading ? (
    <>
      <CustomPlotlineWidget testID={`learn_header_bottom_1`} />
      <CustomPlotlineWidget testID={`learn_header_bottom_2`} />
      {learnSectionData?.length ? <TranslateButton appLanguage={appLanguage} onPress={onPressTranslate} /> : <></>}
      <FlatList
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={colors.palette.white} />}
        data={learnSectionData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        style={styles.FlatList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.PaddingBottom}
        ListEmptyComponent={ListEmptyComponent}
      />
    </>
  ) : (
    <CustomView style={styles.Loader}>
      <LoadProgress visible={true} />
    </CustomView>
  )
})
