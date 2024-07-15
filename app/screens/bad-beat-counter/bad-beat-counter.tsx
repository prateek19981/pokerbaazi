import React, { useEffect, useMemo, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { ActivityIndicator, View } from 'react-native'
import { useStores } from '@models'
import { styles } from './bad-beat-counter.styles'
import { CustomText, CustomView, Icon, ReanimatedScrollView, ScreenHeader, Tooltip } from '@components'
import { BadBeatCommonModal, BadBeatFaq, BadBeatListWithHeader, BadBeatShowdownHands, MyBadBeats, RunMeter } from './components'
import { colors } from '@theme'
import { translate } from '@translate'
import { useNavigation } from '@react-navigation/native'
import { badBeatCounterToolTipProps } from '@constants'
import { TRACK_EVENTS, trackEventCleverTap, trackEventCleverTapWithJustExtraParams } from '@utils'
import { FadeInDown } from 'react-native-reanimated'

const renderToolTip = (store: any) => {
  trackEventCleverTapWithJustExtraParams(
    TRACK_EVENTS.BAD_BEAT_INFO_ICON_CLICKED,
    store.AuthStore,
    { tool_tip: translate(`badBeatCounter.badBeatCounterToolTipHint`) },
    true,
    false,
  )

  return (
    <CustomView style={styles.ToolTipContentContainer}>
      <CustomText style={styles.ToolTipContent}>{translate(`badBeatCounter.badBeatCounterToolTipHint`)}</CustomText>
    </CustomView>
  )
}

interface BadBeatCounterProps {}

export const BadBeatCounter: React.FC<BadBeatCounterProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const scrollViewRef = useRef(null)
  const faqRef = useRef({
    value: null,
  })

  const {
    recentBadBeatsGiven,
    recentBadBeatsReceived,
    setBadBeatCommonModalVisibility,
    selectedBadBeatType,
    selectedBadBeatList,
    recentPlatformBadBeats,
    isUserBadBeatAvailable,
  } = store.BadBeatCounterStore

  const { badBeatGuide, badBeatGuideModalMaxCount } = store.AppStaticConfigStore.badBeatCounterConfig

  const runMeterFilters = useMemo(() => {
    return store.AppStaticConfigStore.badBeatCounterConfig?.runMeterFilters || []
  }, [])

  const defaultHandsForRunScore = useMemo(() => {
    return runMeterFilters[0]?.value || 10
  }, [runMeterFilters])

  const [loading, setLoading] = useState(true)
  const [activeIndex, setActiveIndex] = useState(-1)

  const fetchBadBeatData = useRef(async (handsForRunScore) => {
    await store.BadBeatCounterStore.fetchBadBeatData({ handsForRunScore })
  }).current

  useEffect(() => {
    (async () => {
      await fetchBadBeatData(defaultHandsForRunScore)
      setLoading(false)
      store.BadBeatCounterStore.setInitialSelectedBadBeatTypeAndList()
    })()
    return () => store.BadBeatCounterStore.resetBadBeatCounterData()
  }, [defaultHandsForRunScore])

  useEffect(() => {
    const { badBeatPageVisitCount } = store.AppStateStore
    if (badBeatPageVisitCount < badBeatGuideModalMaxCount) {
      setBadBeatCommonModalVisibility(true, badBeatGuide)
      store.AppStateStore.incrementBadBeatPageVisitCount()
    }
  }, [])

  const handlePressBadBeatInfoIcon = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.BAD_BEAT_QUESTION_ICON_CLICKED, store.AuthStore, {}, true)
    setBadBeatCommonModalVisibility(true, badBeatGuide)
  }).current

  const handleViewAllBadBeatsPress = () => {
    navigation.navigate('MyBadBeatList', {
      recentBadBeatsGiven,
      recentBadBeatsReceived,
      badBeatType: selectedBadBeatType,
    })
  }

  const handleScroll = () => {
    scrollViewRef.current.scrollTo({ y: faqRef.current.value })
    setActiveIndex(0)
  }

  const handleLayout = ({ nativeEvent }) => {
    faqRef.current.value = nativeEvent.layout.y
  }

  return (
    <>
      <BadBeatCommonModal />
      <ScreenHeader
        title={translate(`badBeatCounter.badBeatsHeader`)}
        containerStyle={styles.ScreenHeaderStyle}
        rightComponent={<Icon onPress={handlePressBadBeatInfoIcon} style={styles.Icon} name={'header-question'} size={25} />}
      />
      <View style={styles.DividerContainer}>
        <View style={styles.Divider}></View>
      </View>
      <View style={styles.Container}>
        {loading ? (
          <ActivityIndicator size={'large'} color={colors.palette.white} />
        ) : (
          <ReanimatedScrollView
            ref={scrollViewRef}
            entering={FadeInDown}
            showsVerticalScrollIndicator={false}
            scrollEventThrottle={1}
            contentContainerStyle={styles.Padding}
          >
            <BadBeatShowdownHands />
            <View testID={store.AppStateStore.isBadBeatsUnlocked ? 'my_bbc' : undefined}>
              <View style={styles.BadBeatTitleContainer}>
                <View style={styles.ToolTipContainers}>
                  <CustomText style={styles.Title} testID="bad_beat_counter_text">
                    {translate('badBeatCounter.badBeatsHeader')}
                  </CustomText>
                  <Tooltip
                    skipAndroidStatusBar={true}
                    containerStyle={styles.DropDownContainer}
                    backgroundColor={colors.palette.blueA62}
                    overlayColor={colors.palette.transparent}
                    popover={renderToolTip(store)}
                    closeOnlyOnBackdropPress={true}
                    height={badBeatCounterToolTipProps.toolTipHeight}
                    width={badBeatCounterToolTipProps.toolTipWidth}
                  >
                    <CustomView style={styles.ToolTipIcon}>
                      <Icon name={'info-icon-big'} color={colors.palette.white} size={16} />
                    </CustomView>
                  </Tooltip>
                </View>
                <CustomText style={styles.BBCHint}>
                  {translate(`badBeatCounter.bbcHint`)}
                  <CustomText style={styles.KnowMore} onPress={handleScroll}>
                    {' '}
                    Know more
                  </CustomText>
                </CustomText>
              </View>
              <MyBadBeats />
            </View>
            <RunMeter runMeterFilters={runMeterFilters} fetchBadBeatData={fetchBadBeatData} />
            <View>
              <BadBeatListWithHeader
                listData={isUserBadBeatAvailable ? selectedBadBeatList : recentPlatformBadBeats}
                headerTitle={isUserBadBeatAvailable ? translate('badBeatCounter.myBadBeats') : translate('badBeatCounter.platformBadBeats')}
                subtitle={isUserBadBeatAvailable ? undefined : translate('badBeatCounter.platformBadBeatsSubtitle')}
                displayViewAll={isUserBadBeatAvailable}
                handlePressViewAll={isUserBadBeatAvailable ? handleViewAllBadBeatsPress : undefined}
                showAdditionalHeader={isUserBadBeatAvailable}
                isUserBadBeats={isUserBadBeatAvailable}
              />

              {isUserBadBeatAvailable && recentPlatformBadBeats?.length > 0 && (
                <BadBeatListWithHeader
                  listData={recentPlatformBadBeats}
                  subtitle={translate('badBeatCounter.platformBadBeatsSubtitle')}
                  headerTitle={translate('badBeatCounter.platformBadBeats')}
                />
              )}
            </View>
            <View onLayout={handleLayout}>
              <BadBeatFaq activeIndex={activeIndex} />
            </View>
          </ReanimatedScrollView>
        )}
      </View>
    </>
  )
})
