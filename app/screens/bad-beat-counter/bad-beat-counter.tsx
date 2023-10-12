import React, { useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, ScrollView, ActivityIndicator } from 'react-native'
import { useStores } from '@models'
import Animated, { Easing, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '@baazi-games/rn-utils-reanimated'
import { styles } from './bad-beat-counter.styles'
import {
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  ScreenHeader,
  Tooltip,
} from '@components'
import {
  BadBeatCommonModal,
  BadBeatHandInfoCard,
  BadBeatFaq,
  BadBeatShowdownHands,
  BadBeatHandListHeader,
  HandInfoCardHeight,
  HandInfoCardMargin,
  MyBadBeats,
  RunMeter,
} from './components'
import LinearGradient from 'react-native-linear-gradient'
import { colors } from '@theme'
import { translate } from '@translate'
import { useNavigation } from '@react-navigation/native'
import { BadBeatListEmptyComponent } from './components/bad-beat-list-empty-component/bad-beat-list-empty-component'
import { BAD_BEAT_GRADIENT_COLORS, badBeatCounterToolTipProps } from '@constants'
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

  const { recentBadBeatsGiven, recentBadBeatsReceived, setBadBeatCommonModalVisibility, isPlatformBadBeatAvailable, selectedBadBeatType, selectedBadBeatList } = store.BadBeatCounterStore

  const { badBeatGuide, badBeatGuideModalMaxCount } = store.AppStaticConfigStore.badBeatCounterConfig

  const [continueAnimation, setContinueAnimation] = useState(false)
  const [lastAnimatedHotCardIndex, setLastAnimatedHotCardIndex] = useState(-1)
  const [lastAnimatedColdCardIndex, setLastAnimatedColdCardIndex] = useState(-1)
  const [loading, setLoading] = useState(true)

  const badBeatListPositionY = useRef(0)
  const badBeatListItemsRef = useRef([])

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

  useEffect(() => {
    (async () => {
      await store.BadBeatCounterStore.fetchBadBeatData()
      setLoading(false)
      store.BadBeatCounterStore.setInitialSelectedBadBeatTypeAndList()
    })()
    return () => store.BadBeatCounterStore.resetBadBeatCounterData()
  }, [])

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

  const handleGivenPress = () => {
    if (selectedBadBeatType !== 'given') {
      store.BadBeatCounterStore.setSelectedBadBeatTypeAndList('given')
    }
  }

  const handleReceivedPress = () => {
    if (selectedBadBeatType !== 'received') {
      store.BadBeatCounterStore.setSelectedBadBeatTypeAndList('received')
    }
  }

  const renderBadBeatHandInfo = useCallback(({ item, index }) => {
    const i = selectedBadBeatType === 'given' ? lastAnimatedHotCardIndex : lastAnimatedColdCardIndex
    const deckCardsMode = index <= i ? 'highlight' : 'default'
    return (
      <BadBeatHandInfoCard
        key={`Bad-Beat-Item-${index}`}
        data={item}
        ref={(ref: any) => {
          badBeatListItemsRef.current[index] = ref
        }}
        deckCardsMode={deckCardsMode}
        isPlatformBadBeatAvailable={isPlatformBadBeatAvailable}
        index={index}
        selectedBadBeatType={selectedBadBeatType}
      />
    )
  }, [selectedBadBeatType, isPlatformBadBeatAvailable])

  // find next visible item on scroll and animate it for the first time
  const onScroll = ({ nativeEvent }) => {
    const cardHeight = HandInfoCardHeight + HandInfoCardMargin
    const y = nativeEvent.contentOffset.y - badBeatListPositionY.current + 1.2 * cardHeight
    const indexOnScreen = Math.floor(y / cardHeight)

    if (indexOnScreen < 0) {
      return
    }
    if (selectedBadBeatType === 'given' && indexOnScreen === lastAnimatedHotCardIndex + 1) {
      setLastAnimatedHotCardIndex(indexOnScreen)
      badBeatListItemsRef.current?.[indexOnScreen]?.animate()
    } else if (selectedBadBeatType === 'received' && indexOnScreen === lastAnimatedColdCardIndex + 1) {
      setLastAnimatedColdCardIndex(indexOnScreen)
      badBeatListItemsRef.current?.[indexOnScreen]?.animate()
    }
  }

  const onBadBeatListLayout = ({ nativeEvent }) => {
    badBeatListPositionY.current = nativeEvent.layout.y
  }

  const handleViewAllBadBeatsPress = () => {
    navigation.navigate('MyBadBeatList', {
      recentBadBeatsGiven,
      recentBadBeatsReceived,
      badBeatType: selectedBadBeatType,
      isPlatformBadBeatAvailable
    })
  }

  const onPressPlayNow = useRef(() => {
    navigation.navigate('Home')
  }).current

  const ListEmptyComponent = () => <BadBeatListEmptyComponent selectedBadBeatType={selectedBadBeatType} onPressPlayNowButton={onPressPlayNow} />
  const renderPopover = () => {
    trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.BAD_BEAT_INFO_ICON_CLICKED, store.AuthStore, { tool_tip: translate(`badBeatCounter.myBadBeatToolTipHint`) }, true, false)
    return (
      <CustomView style={styles.ToolTipContentContainer} >
        <CustomText style={styles.ToolTipContent}>{translate(`badBeatCounter.myBadBeatToolTipHint`)}</CustomText>
      </CustomView>
    )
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
          <ScrollView showsVerticalScrollIndicator={false} onScroll={onScroll} scrollEventThrottle={1} contentContainerStyle={styles.Padding}>
            <BadBeatShowdownHands handleContinueAnimation={handleContinueAnimation} />
            <Animated.View style={myBadBeatStyle} testID={store.AppStateStore.isBadBeatsUnlocked ? "my_bbc" : undefined}>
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
                <CustomText style={styles.BBCHint}>{ translate(`badBeatCounter.bbcHint`)}</CustomText>
              </View>
              <MyBadBeats />
            </Animated.View>
            <Animated.View style={runMeterStyle}>
              <RunMeter />
            </Animated.View>
            <Animated.View style={filterStyle}>
              <LinearGradient colors={BAD_BEAT_GRADIENT_COLORS} style={styles.BadBeatsHeader}>
                <View style={styles.BadBeatsHeaderTitleContainer}>
                  <View style={styles.FlexRow}>
                    {
                      !isPlatformBadBeatAvailable
                        ? <>
                          <CustomText style={styles.BadBeatsHeaderTitle}>{translate('badBeatCounter.myBadBeats')}</CustomText>
                          <Tooltip
                            skipAndroidStatusBar={true}
                            containerStyle={styles.DropDownContainer}
                            backgroundColor={colors.palette.blueA62}
                            overlayColor={colors.palette.transparent}
                            popover={renderPopover()}
                            closeOnlyOnBackdropPress={true}
                            height={badBeatCounterToolTipProps.toolTipHeight}
                            width={badBeatCounterToolTipProps.toolTipWidth}
                          >
                            <CustomView style={styles.ToolTipIcon}>
                              <Icon name={'info-icon-big'} color={colors.palette.white} size={16} />
                            </CustomView>
                          </Tooltip>
                        </> : <CustomText style={styles.BadBeatsHeaderTitle} testID="recent_bad_beat_text">{translate('badBeatCounter.platformBadBeats')}</CustomText>
                    }
                  </View>
                  {
                    !isPlatformBadBeatAvailable &&
                      <CustomTouchableOpacity onPress={handleViewAllBadBeatsPress} testID='view_last_20'>
                        <CustomText style={styles.ViewAll}>{translate('badBeatCounter.viewRecentBadBeats')}</CustomText>
                    </CustomTouchableOpacity>
                  }
                </View>
                {
                  !isPlatformBadBeatAvailable
                    ? <BadBeatHandListHeader
                    onGivenPress={handleGivenPress}
                    onReceivedPress={handleReceivedPress}
                    selected={selectedBadBeatType}
                  /> : <></>
                }
              </LinearGradient>
            </Animated.View>
            {
              selectedBadBeatList?.length ? (
                <ScrollView onLayout={onBadBeatListLayout} style={styles.BadBeatList}>
                  {
                    selectedBadBeatList?.map((item: any, index: number) => {
                      return renderBadBeatHandInfo({ item, index })
                    })
                  }
                </ScrollView>
              ) : <ListEmptyComponent />
            }
            <Animated.View style={faqStyle}>
              <BadBeatFaq />
            </Animated.View>
          </ScrollView>
        )}
      </View>
    </>
  )
})
