import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing
} from 'react-native-reanimated'
import {
  CustomFastText,
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  GenericErrorLottie,
  LoadProgress,
  ScreenHeader
} from '@components'
import { getImage, SVGS } from '@assets'
import { colors } from '@theme'
import { NPSHeaderBackground } from '@components'
import { HEADER_OVERFLOW_HEIGHT, LOGO_GROUP_HEIGHT, NPS_HEADER_HEIGHT, styles, TOUR_ITEM_HEIGHT } from './nps-daily-winners.styles'
import { CustomFilter, DailyTournamentTile } from './components'
import { Tournament } from './nps-daily-winners.props'
import { yesterday } from '@constants'
import { translate } from '@translate'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { Logger } from '@services'
import { Device, images } from '@utils'
import { ScrollView } from 'react-native'

export const NPSTitle: React.FC< {scrollY: SharedValue<number> }> = (props) => {
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(props.scrollY?.value, [0, NPS_HEADER_HEIGHT, HEADER_OVERFLOW_HEIGHT], [0, 1, 1])
  }))
  return (
    <Animated.View style={style}>
      <CustomText style={styles.NPSHeaderTitle}>{translate('nps.npsDailyWinners.header')}</CustomText>
    </Animated.View>
  )
}
export const NPSSearchIcon: React.FC = React.memo(() => {
  const navigation = useNavigation()
  const onPress = (): void => {
    navigation.navigate('NPSSearchDailyWinners')
  }
  return (
    <CustomTouchableOpacity onPress={onPress}>
      <SVGS.FilterSearchIcon height={26} width={26} fill={colors.palette.white} />
    </CustomTouchableOpacity>
  )
})

export const NPSDailyWinners: React.FC = () => {
  const store = useStores()
  const flatListRef = useRef<Animated.FlatList<any> | null>(null)
  const [page, setPage] = useState(1)
  const [hasNext, setHasNext] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [tournaments, setTournaments] = useState<any[]>([])
  const [selectedDate, setSelectedDate] = useState(yesterday)
  const [npsStartDate, setNpsStartDate] = useState(yesterday)

  const navigation = useNavigation()
  const isSingleTournament = tournaments?.length === 1
  const isDoubleTournament = tournaments?.length === 2
  const dynamicContainerStyle = useMemo(
    () => ({
      paddingTop: NPS_HEADER_HEIGHT + 16,
      paddingBottom: tournaments?.length === 1
        ? (Device.windowHeight - TOUR_ITEM_HEIGHT - LOGO_GROUP_HEIGHT )
        : tournaments?.length === 2
          ? (Device.windowHeight - TOUR_ITEM_HEIGHT * 2 - LOGO_GROUP_HEIGHT + 24 )
          : 60
    }),
    [isSingleTournament, isDoubleTournament]
  )

  const scrollY = useSharedValue(0)
  const onScroll = useAnimatedScrollHandler({
    onScroll: (ev) => {
      scrollY.value = ev.contentOffset.y
    }
  })

  const animatedNPSLogoStyle = useAnimatedStyle(() => ({
    transform: [
      {translateY: interpolate(scrollY.value, [0, HEADER_OVERFLOW_HEIGHT], [0, -HEADER_OVERFLOW_HEIGHT], Extrapolation.CLAMP)}
    ],
    opacity: interpolate(scrollY.value, [0, HEADER_OVERFLOW_HEIGHT / 2], [1, 0], Extrapolation.CLAMP)
  }))

  const animatedFilterStyle = useAnimatedStyle(() => ({
    transform: [
      {translateY: interpolate(scrollY.value, [0, LOGO_GROUP_HEIGHT], [0, -LOGO_GROUP_HEIGHT], Extrapolation.CLAMP)}
    ],
    backgroundColor: interpolateColor(scrollY.value,  [0, LOGO_GROUP_HEIGHT], ['transparent', colors.palette.black00])
  }))

  const animatedHeaderBackgroundStyle =  useAnimatedStyle(() => ({
    transform: [
      {translateY: interpolate(scrollY.value, [0, LOGO_GROUP_HEIGHT], [0, -LOGO_GROUP_HEIGHT], Extrapolation.CLAMP)}
    ],
    backgroundColor: interpolateColor(scrollY.value,  [0, LOGO_GROUP_HEIGHT], ['transparent', colors.palette.black00])
  }))
  const resetScroll = (): void => {
    'worklet'
    scrollY.value = withTiming(0, {easing: Easing.linear})
  }

  const fetchData = async (date: string): Promise<void> => {
    try {
      setIsLoading(true)
      // reseting page and has next
      setPage(1)
      setHasNext(false)

      const data = await store.NPSStore?.fetchNPSTournamentsWinner(date, 8, 1)
      data?.tournaments && setTournaments(data?.tournaments)
      data?.npsStartDate && setNpsStartDate(data?.npsStartDate)
      setHasNext(!!data?.hasNext)

      if (tournaments.length) {
        flatListRef.current?.scrollToOffset({
          offset: scrollY.value
        })
        resetScroll()
      }

    } catch (e) {
      Logger.log('[nps] error in fetch data', JSON.stringify(e))
    } finally {
      setIsLoading(false)
    }
  }

  const fetchMoreData = async (date: string, pageNo: number): Promise<void> => {
    try {
      const data = await store.NPSStore?.fetchNPSTournamentsWinner(date, 8, pageNo)

      data?.tournaments && data?.tournaments?.length && setTournaments(prevData => [ ...prevData, ...data.tournaments])
      setHasNext(!!data?.hasNext)
      // data?.npsStartDate && setNpsStartDate(data?.npsStartDate) // dont need to set this again
    } catch (e) {
      Logger.log('[nps] error in fetch more data', JSON.stringify(e))
    }
  }

  const onPressRetryButton = (): void => {
    fetchData(selectedDate)
  }

  const onEndReached = (): void => {
    if (!hasNext) return
    const nextPage = page + 1
    setPage(nextPage) // setting this here instead of fetchmoredata to avoid debouning based on page number
    fetchMoreData(selectedDate, nextPage)
  }

  useEffect(() => {
    fetchData(selectedDate)
  }, [selectedDate])

  const renderItem = useCallback(({item}: {item: Tournament}) => {
    const onFinalTablePress = (): void => {
      navigation.navigate('NPSWinnersFinalTable', {
        tournamentId: item.tournamentId,
        tournamentName: item.tournamentName,
        startDate: selectedDate
      })
      trackEventCleverTap(TRACK_EVENTS.NPS_WINNER_FT_CLICKED, store.AuthStore, {
        tournament_id: item.tournamentId,
        tournament_name: item.tournamentName,
        screen: 'nps_daily_winner_screen',
        action: 'final_table'
      })
    }
    return (<DailyTournamentTile tournament={item} onFinalTablePress={onFinalTablePress}/>)
  }, [selectedDate])

  return (
    <CustomView style={styles.Container}>
      <NPSHeaderBackground />
      <Animated.View style={[styles.AnimatedLogoUnderlayStyle, animatedHeaderBackgroundStyle]}/>
      <ScreenHeader
        containerStyle={styles.ScreenHeaderContainer}
        rightComponent={<NPSSearchIcon/>}
        centerComponent={<NPSTitle scrollY={scrollY}/>}
      />
      {
        isLoading
          ? <LoadProgress/>
          : !tournaments.length
            ? <GenericErrorLottie
              detail={translate('nps.finalTable.noDataTitle')}
              info={translate('nps.finalTable.noDataInfo')}
              containerStyle={styles.ErrorContainerStyle}
              style={styles.ErrorImage}
              errorDetailStyle={styles.ErrorDetailStyle}
              buttonStyle={styles.ButtonStyle}
              errorInfoStyle={styles.ErrorInfoStyle}
              lottieSource={images.image_ipm_no_internet}
              isLottie={false}
              isImage={true}
              actionText={translate('nps.finalTable.actionText')}
              actionTextStyle={styles.ActionText}
              onPress={onPressRetryButton}
            />
            : <Animated.FlatList
              ref={flatListRef}
              contentContainerStyle={dynamicContainerStyle}
              data={tournaments}
              renderItem={renderItem}
              keyExtractor={(item) => String(item?.tournamentId)}
              onScroll={onScroll}
              scrollEventThrottle={16}
              showsVerticalScrollIndicator={false}
              bounces={false}
              onEndReachedThreshold={0.5}
              onEndReached={onEndReached}
            />
      }
      <Animated.View style={[styles.NPSLogoWrapperStyle, animatedNPSLogoStyle]}>
        {/* total height 152 */}
        <Animated.View style={styles.NPSContainer}>
          <CustomImage source={getImage('nps_logo')} resizeMode="contain" style={styles.NPSImage} />
          <CustomFastText style={styles.NPSText}>{translate('nps.npsDailyWinners.npsTitle')}</CustomFastText>
          <CustomImage source={getImage('winners_gradient_text')} resizeMode="contain" style={styles.WinnerGradientText} />
        </Animated.View>
      </Animated.View>
      {/* total height 48 */}
      <Animated.View style={[styles.FilterGroupWrapperStyle, animatedFilterStyle]}>
        <ScrollView style={styles.FilterGroupScrollWrapper} horizontal bounces={false} showsHorizontalScrollIndicator={false}>
          <CustomFilter npsStartDate={npsStartDate} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
        </ScrollView>
      </Animated.View>
    </CustomView>
  )
}