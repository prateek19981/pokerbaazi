import React, { useEffect, useMemo, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, ScrollView, ActivityIndicator } from 'react-native'
import { useStores } from '@models'
import Animated, { Easing, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '@baazi-games/rn-utils-reanimated'
import { styles } from './bad-beat-counter.styles'
import { CustomText, CustomView, Icon, ScreenHeader, Tooltip } from '@components'
import { BadBeatCommonModal, BadBeatFaq, BadBeatShowdownHands, MyBadBeats, RunMeter, BadBeatListWithHeader } from './components'
import { colors } from '@theme'
import { translate } from '@translate'
import { useNavigation } from '@react-navigation/native'
import { badBeatCounterToolTipProps } from '@constants'
import { TRACK_EVENTS, trackEventCleverTap, trackEventCleverTapWithJustExtraParams } from '@utils'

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
  const myBadBeatsOpacity = useSharedValue(0)
  const runMeterOpacity = useSharedValue(0)
  const faqOpacity = useSharedValue(0)
  const filtersOpacity = useSharedValue(0)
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

  const [continueAnimation, setContinueAnimation] = useState(false)
  const [loading, setLoading] = useState(true)
  const [activeIndex, setActiveIndex] = useState(-1)

  const myBadBeatStyle = useAnimatedStyle(() => {
    return {
      opacity: myBadBeatsOpacity.value,
    }
  })

  const runMeterStyle = useAnimatedStyle(() => {
    return {
      opacity: runMeterOpacity.value,
    }
  })

  const faqStyle = useAnimatedStyle(() => {
    return {
      opacity: faqOpacity.value,
    }
  })

  const filterStyle = useAnimatedStyle(() => {
    return {
      opacity: filtersOpacity.value,
    }
  })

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

  useEffect(() => {
    (async () => {
      if (continueAnimation) {
        await animateTiming(myBadBeatsOpacity, 1, { duration: 500, easing: Easing.linear })
        await animateTiming(runMeterOpacity, 1, { duration: 500, easing: Easing.linear })
        await animateTiming(filtersOpacity, 1, { duration: 500, easing: Easing.linear })
        await animateTiming(faqOpacity, 1, { duration: 500, easing: Easing.linear })
      }
    })()
  }, [continueAnimation])

  const handlePressBadBeatInfoIcon = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.BAD_BEAT_QUESTION_ICON_CLICKED, store.AuthStore, {}, true)
    setBadBeatCommonModalVisibility(true, badBeatGuide)
  }).current

  const handleContinueAnimation = () => {
    setContinueAnimation(true)
  }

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
          <ScrollView
            ref={scrollViewRef}
            showsVerticalScrollIndicator={false}
            scrollEventThrottle={1}
            contentContainerStyle={styles.Padding}
          >
            <BadBeatShowdownHands handleContinueAnimation={handleContinueAnimation} />
            <Animated.View style={myBadBeatStyle} testID={store.AppStateStore.isBadBeatsUnlocked ? 'my_bbc' : undefined}>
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
            </Animated.View>
            <Animated.View style={runMeterStyle}>
              <RunMeter runMeterFilters={runMeterFilters} fetchBadBeatData={fetchBadBeatData} />
            </Animated.View>
            <Animated.View style={filterStyle}>
              <BadBeatListWithHeader
                listData={isUserBadBeatAvailable ? selectedBadBeatList : recentPlatformBadBeats}
                headerTitle={isUserBadBeatAvailable ? translate('badBeatCounter.myBadBeats') : translate('badBeatCounter.platformBadBeats')}
                subtitle={isUserBadBeatAvailable ? null : translate('badBeatCounter.platformBadBeatsSubtitle')}
                displayViewAll={isUserBadBeatAvailable}
                handlePressViewAll={isUserBadBeatAvailable ? handleViewAllBadBeatsPress : null}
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
            </Animated.View>
            <Animated.View style={faqStyle} onLayout={handleLayout}>
              <BadBeatFaq activeIndex={activeIndex} />
            </Animated.View>
          </ScrollView>
        )}
      </View>
    </>
  )
})
