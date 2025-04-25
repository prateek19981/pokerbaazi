import React, { memo, useCallback, useRef, useState } from 'react'
import {
  CustomFastText,
  CustomImage,
  CustomPlotlineWidget,
  CustomTouchableOpacity,
  CustomView,
  ScreenHeaderBlurView
} from '@components'
import { PokerTvHeaderCarousal } from '../poker-tv-header-carousal/poker-tv-header-carousal'
import { styles } from '../../poker-tv-home.styles'
import { useStores } from '@models'
import { HEADER_HEIGHT } from '@constants'
import { observer } from 'mobx-react-lite'
import { PokerTvSeries } from '../poker-tv-series/poker-tv-series'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { AppLanguage } from '../../../../models/app-state'
import { POKER_TV_SECTION_TYPES, POKER_TV_SECTIONS, POKER_TV_TABS } from '@constants'
import { useFocusEffect } from '@react-navigation/native'
import { FlatList } from 'react-native-gesture-handler'
import { RefreshControl } from 'react-native'
import { colors } from '@theme'
import { Loader } from '../loader/loader'
import { PokerTvEmptyListComponent } from '../poker-tv-empty-list-component'

const TranslateButton = memo(({ appLanguage, onPress }: { onPress: FunctionType; appLanguage: AppLanguage }) => (
  <CustomTouchableOpacity testID={'learn-translate-button'} style={styles.TranslateButtonContainer} onPress={onPress}>
    <CustomFastText style={styles.TranslateText}>
      {translate(appLanguage === AppLanguage.ENGLISH ? 'pokerTv.translateToHindi' : 'pokerTv.translateToEnglish')}
    </CustomFastText>
    <CustomImage
      source={images[appLanguage === AppLanguage.ENGLISH ? 'image_translate_english' : 'image_translate_hindi']}
      height={20}
      width={20}
    />
  </CustomTouchableOpacity>
))

export interface PokerTvLearnInterface {
  route: {
    params: {
      getHomeScreenData: FunctionType
    }
  }
}

export const PokerTvLearn = observer((props: PokerTvLearnInterface) => {
  const keyExtractor = (item: any) => `poker-tv-learn-item-${item.id}`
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
      screen_name: POKER_TV_SECTIONS.learn
    })
    store.AppStateStore.toggleAppLanguage()
  }

  const renderItem = useCallback(
    ({ item, index }) => {
      const backgroundColor = index % 2 === 1 ? colors.palette.black1619 : colors.transparent
      const paddingStyle = { paddingVertical: index === 0 && item?.sectionType === POKER_TV_SECTION_TYPES.carousel ? 0 : 12 }
      return (
        <>
          <CustomPlotlineWidget testID={`learn_section_top_1_${item?.id}`} />
          <CustomPlotlineWidget testID={`learn_section_top_2_${item?.id}`} />
          <CustomView style={[styles.SectionContainerStyle, { backgroundColor, ...paddingStyle }]}>
            {item?.sectionType === POKER_TV_SECTION_TYPES.carousel
              ? (
                <PokerTvHeaderCarousal tab={POKER_TV_TABS.learn.name} key={index} items={item?.banners} />
              )
              : (
                <></>
              )}
            {item?.sectionType === POKER_TV_SECTION_TYPES.series ? <PokerTvSeries tab={POKER_TV_TABS.learn.name} series={item} /> : <></>}
          </CustomView>
          <CustomPlotlineWidget testID={`learn_section_bottom_1_${item?.id}`} />
          <CustomPlotlineWidget testID={`learn_section_bottom_2_${item?.id}`} />
        </>
      )
    },
    [learnSectionData]
  )

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await getHomeScreenData(POKER_TV_SECTIONS.learn)
    setRefreshing(false)
  }).current

  const tabFocusedToLearn = () => {
    trackEventCleverTap(TRACK_EVENTS.TAB_CHANGED, store.AuthStore, {
      tab_name: POKER_TV_TABS.learn.name
    })
    store.PokerTvStore.setSelectedTab(POKER_TV_TABS.learn.name)
  }

  useFocusEffect(
    useCallback(() => {
      (async () => {
        !isInitialDataFetched.current && setLoading(true)
        await getHomeScreenData(POKER_TV_SECTIONS.learn)
        isInitialDataFetched.current = true
        setLoading(false)
      })()
      tabFocusedToLearn()
    }, [store.AppStateStore.appLanguage])
  )

  return (
    <>
      {!isLoading
        ? (
          <>
            <CustomPlotlineWidget testID={'learn_header_bottom_1'} />
            <CustomPlotlineWidget testID={'learn_header_bottom_2'} />
            <FlatList
              refreshControl={
                <RefreshControl
                  refreshing={isRefreshing}
                  onRefresh={onRefresh}
                  progressViewOffset={HEADER_HEIGHT}
                  tintColor={colors.palette.white}
                />
              }
              data={learnSectionData}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
              style={styles.FlatList}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.PaddingBottom}
              ListEmptyComponent={
                <PokerTvEmptyListComponent
                  errorInfo={translate('pokerTv.noContentAvailable')}
                  lottieSource={images.image_poker_tv_no_content}
                />
              }
            />
          </>
        )
        : (
          <Loader />
        )}
      {learnSectionData?.length && !isLoading ? <TranslateButton appLanguage={appLanguage} onPress={onPressTranslate} /> : <></>}
      <ScreenHeaderBlurView />
    </>
  )
})
