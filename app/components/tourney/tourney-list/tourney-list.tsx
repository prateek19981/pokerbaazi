import React, { FunctionComponent, memo, useMemo, useRef } from 'react'
import { RefreshControl, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { colors, useTheme } from '@theme'
import { AudioPlayer, Device, insertPlotlineWidgets, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'
import { GAME_LIST_TYPE, GameVariants, LOBBY_TYPE, PLOTLINE_WIDGET_TYPE, TourneyType } from '@constants'
import { config } from '@config'
import { SVGS } from '@assets'

import { CustomFlashList } from '../../custom-flash-list'
import { SngListCompact } from '../../sng'
import { CustomFastText, CustomTouchableOpacity } from '../../custom-native-components'
import { CustomPlotlineWidget } from '../../custom-plotline-widget'
import { CustomShimmerPlaceholder } from '../../custom-shimmer-placeholder'
import { TourneyListItem } from '../tourney-list-item/tourney-list-item'
import { CustomLinearGradient } from '../../custom-linear-gradient'
import { TinyCarouselReanimated } from '../../carousel-reanimated'
import { Icon } from '../../icon'

import { MyRegisteredTourneyListCompact } from '../my-registered-tourney-list-compact'

import { FILTERS_CONTAINER_HEIGHT } from '../../../screens/home-tourney/home-tourney.styles'
import { TourneysListProps } from './tourney-list.props'
import { makeStyles } from './tourney-list.styles'
import { TourneyHighlightItem } from '../tourney-highlights-item'

enum TITLE {
  MY_TOURNEY = -3,
  SNG_COMPACT = -2,
  NO_TITLE = -1,
  LATE_REG,
  STARTING_NEXT,
  STARTING_LATER,
  FINISHED,
  HIGHLIGHTS
}

const titleDetails = [
  {
    title: 'Late registration available',
    icon: 'late-reg-available-icon',
    lightStyle: {
      background: [colors.palette.green0FT40, colors.palette.green0FT11, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.green0F
    },
    darkStyle: {
      background: [colors.palette.green0FT80, colors.palette.green0FT11, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.greyD3
    }
  },
  {
    title: 'Starting in next 2 hours',
    icon: 'starting-next-hours-icon',
    lightStyle: {
      background: [colors.palette.blue04T40, colors.palette.blue04T11, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.blue04
    },
    darkStyle: {
      background: [colors.palette.blue04T90, colors.palette.blue04T40, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.greyD3
    }
  },
  {
    title: 'Starting later',
    icon: 'starting-later-icon',
    lightStyle: {
      background: [colors.palette.blue04T40, colors.palette.blue04T11, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.blue04
    },
    darkStyle: {
      background: [colors.palette.blue04T90, colors.palette.blue04T40, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.greyD3
    }
  },
  {
    title: 'Started',
    icon: 'started-finished-icon',
    lightStyle: {
      background: [colors.palette.redAE40, colors.palette.redAE10, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.redAE
    },
    darkStyle: {
      background: [colors.palette.redAE40, colors.palette.redAE10, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.greyD3
    }
  }
]

const FooterComponent = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const onViewCompletedTournaments = useRef(() => {
    navigation.navigate('HomeTourneyFinished')
  }).current

  return (
    <CustomTouchableOpacity style={styles.FinishedContainer} onPress={onViewCompletedTournaments}>
      <CustomFastText style={styles.FinishedText}>{translate('tourney.viewFinishedTour')}</CustomFastText>
    </CustomTouchableOpacity>
  )
}

const SngListComponent = observer((props: any) => {
  const { styles, onHeaderPress, colors } = props
  const store = useStores()

  if (store.HomeTourneysListStore?.filterDetails?.searchText) {
    return null
  }

  return (
    <View style={styles.SectionContainer}>
      <View style={styles.SectionHeader}>
        <View testID="games-lobby-tournaments-sng-title" style={styles.SectionHeaderTextContainer}>
          <CustomFastText style={styles.SectionMainTitle}>Sit & Go</CustomFastText>
          <CustomFastText style={styles.SectionSubTitle}>⚡ Try this quick tournament format</CustomFastText>
        </View>
        <CustomTouchableOpacity testID="games-lobby-tournaments-sng-view-all" onPress={onHeaderPress}>
          <View style={styles.SectionHeaderRedirectionContainer}>
            <CustomFastText style={styles.SectionRedirectionText}>View All</CustomFastText>
            <SVGS.ArrowLongRight fill={colors.inverseBlackWhiteColor} width={20} />
          </View>
        </CustomTouchableOpacity>
      </View>
      <SngListCompact />
    </View>
  )
})

const SectionTitle = ({ title }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (titleDetails[title]) {
    return (
      <CustomLinearGradient
        testID={`games-lobby-tournaments-section-header-${title}`}
        colors={isDark ? titleDetails[title].darkStyle.background : titleDetails[title].lightStyle.background}
        useAngle={true}
        angle={90}
        style={styles.Content}
      >
        <Icon name={titleDetails[title].icon}
          size={20}
          style={styles.ContentIcon}
          color={isDark ? titleDetails[title].darkStyle.color : titleDetails[title].lightStyle.color} />
        <CustomFastText style={[styles.ContentValue, { color: isDark ? titleDetails[title].darkStyle.color : titleDetails[title].lightStyle.color }]}>{titleDetails[title].title}</CustomFastText>
      </CustomLinearGradient>
    )
  }
  return null
}

const TourneyListComponent: FunctionComponent<TourneysListProps> = props => {
  const {
    tourneyList = [],
    onRefresh,
    isRefreshing,
    isPlaceholderVisible,
    tabFocused,
    listType,
    onScrollListener,
    banners,
    registeredTourneyList,
    lobbyType = LOBBY_TYPE.TOURNEY,
    onlyCompleted = false,
    showSpecialHighlights = false,
  } = props

  const store = useStores()
  const tabFocusedRef = useRef(tabFocused)
  const { plotlineWidgetConfig = {} } = store.AppStaticConfigStore?.plotlineConfig || {}
  const {
    tournamentListWidgets = [],
    freeRollListWidgets = [],
  } = plotlineWidgetConfig

  // Note: Keep the value of tabFocused in a reference because renderItem is not being re-rendered again, and it keeps the old value of tabFocused.
  if (tabFocusedRef.current !== tabFocused) {
    tabFocusedRef.current = tabFocused
  }

  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const getSectionWithHighlight = useRef((tourneyList: any[], isShowHighlight: boolean, tournamentHighlightsConfig: Record<string, any>, itemType: TITLE) => {
    const heading: any[] = []
    if (tourneyList.length) {
      heading.push({ itemType })
    }
    let sectionItems: any[] = [...heading, ...tourneyList]
    if (isShowHighlight) {
      if (tournamentHighlightsConfig?.alignPosition === -1) {
        sectionItems = [{ itemType: TITLE.HIGHLIGHTS }, ...heading, ...tourneyList]
      } else if (tournamentHighlightsConfig?.alignPosition === 0) {
        sectionItems = [...heading, { itemType: TITLE.HIGHLIGHTS }, ...tourneyList]
      } else {
        sectionItems = [...heading, ...tourneyList, { itemType: TITLE.HIGHLIGHTS }]
      }
    }
    return sectionItems
  }).current

  const data = useMemo(() => {
    if (onlyCompleted) {
      const finished: any[] = []
      tourneyList.forEach((item: { status: number; startTime: number }) => {
        finished.push({ itemType: TITLE.NO_TITLE, ...item })
      })
      return finished.sort((a, b) => a.status - b.status)
    }

    const lateReg: any[] = []
    const startingNext: any[] = []
    const startingLater: any[] = []
    const finished: any[] = []

    tourneyList.forEach((item: { status: number; startTime: number }) => {
      if (item.status === 8) {
        lateReg.push({ itemType: TITLE.NO_TITLE, ...item })
      }

      if (item.status === 1 && Date.now() - item.startTime < 7200) {
        const toStart = item.startTime - new Date().getTime()
        if (toStart < 7200000) {
          startingNext.push({ itemType: TITLE.NO_TITLE, ...item })
        } else {
          startingLater.push({ itemType: TITLE.NO_TITLE, ...item })
        }
      }

      if (item.status === 0) {
        startingLater.push({ itemType: TITLE.NO_TITLE, ...item })
      } else if ([3, 5].includes(item.status)) {
        finished.push({ itemType: TITLE.NO_TITLE, ...item })
      }
    })

    finished.sort((a, b) => a.status - b.status)

    const mergedData: any[] = []

    const { sitAndGoConfig, tournamentHighlightsConfig } = store.AppStaticConfigStore || {}

    const isShowHighlight = showSpecialHighlights && tournamentHighlightsConfig?.showTournamentHighlights

    mergedData.push(...getSectionWithHighlight(lateReg, isShowHighlight && tournamentHighlightsConfig.sectionId === 'LATE_REG', tournamentHighlightsConfig, TITLE.LATE_REG))

    mergedData.push(...getSectionWithHighlight(startingNext, isShowHighlight && tournamentHighlightsConfig.sectionId === 'STARTING_NEXT', tournamentHighlightsConfig, TITLE.STARTING_NEXT))

    mergedData.push(...getSectionWithHighlight(startingLater, isShowHighlight && tournamentHighlightsConfig.sectionId === 'STARTING_LATER', tournamentHighlightsConfig, TITLE.STARTING_LATER))

    mergedData.push(...getSectionWithHighlight(finished, isShowHighlight && tournamentHighlightsConfig.sectionId === 'STARTED', tournamentHighlightsConfig, TITLE.FINISHED))

    if (tourneyList?.length) {
      if (
        (listType === GAME_LIST_TYPE.TOURNAMENT && sitAndGoConfig?.showInTourneyListing) ||
        (listType === GAME_LIST_TYPE.FREE_ROLL && sitAndGoConfig?.showInFreerollListing)
      ) {
        const sngIndex = mergedData.findIndex(item => item.itemType === TITLE.STARTING_NEXT)
        mergedData.splice(sngIndex === -1 ? 0 : sngIndex, 0, { itemType: TITLE.SNG_COMPACT })
      }
    }

    // My Tournaments
    if (registeredTourneyList?.length) {
      mergedData.unshift({ itemType: TITLE.MY_TOURNEY })
    }

    let plotlineTourneyListWidgets: any[]
    switch (listType) {
      case GAME_LIST_TYPE.TOURNAMENT:
        plotlineTourneyListWidgets = tournamentListWidgets
        break
      case GAME_LIST_TYPE.FREE_ROLL:
        plotlineTourneyListWidgets = freeRollListWidgets
        break
      default:
        plotlineTourneyListWidgets = []
        break
    }
    if (plotlineTourneyListWidgets.length && mergedData?.length) {
      return insertPlotlineWidgets(mergedData, plotlineTourneyListWidgets, listType)
    }
    return mergedData

  }, [tourneyList, registeredTourneyList])

  const onTourneyPress = useRef((tourney: TourneyType) => {
    AudioPlayer.playClickSound()
    trackCustomEventFirebase(TRACK_EVENTS.TOURNAMENT_SELECTED, store.AuthStore,
      {
        buyIn: tourney.buyIn,
        featured: tourney.featured,
        miniGameTypeId: tourney.gameId,
        isSatellite: tourney.isSatellite,
        playerCount: tourney.playerCount,
        tournamentStartTime: tourney.startTime,
        tournamentPrize: tourney.winAmount,
        tournamentName: tourney.tourneyName,
        tournamentId: tourney.tourneyId,
        isMultiDay: tourney.isMultiDay,
        isBountyTournament: tourney.bountyTournament,
        isWinTheButtonTournament: tourney.winTheButtons,
        listType,
        gameType: GameVariants[tourney.gameId]
      },
    )
    if (tabFocusedRef.current) {
      navigation.navigate('HomeTourneyDetails', {
        tourney: {
          status: tourney.status,
          tourneyId: tourney.tourneyId,
          serverId: tourney.serverId,
          gameType: tourney.gameType,
          serverUrl: tourney.serverUrl,
          tourneyName: tourney.tourneyName,
          tourneyShortName: tourney.tourneyShortName,
          listType
        },
      })
    }
  }).current

  const HeaderComponent = useMemo(() => {
    if (!store.AppStaticConfigStore?.playStoreHideDetails && banners?.length) {
      return listType === GAME_LIST_TYPE.TOURNAMENT ? (
        <View style={styles.HeaderContainer}>
          <TinyCarouselReanimated items={banners} from={listType} showHowToPlay={false} useHorizontalScroll={Device.isAndroid} />
        </View>
      ) : <TinyCarouselReanimated items={banners} from={listType} showHowToPlay={true} useHorizontalScroll={Device.isAndroid} />
    } else {
      return listType === GAME_LIST_TYPE.TOURNAMENT ? <View style={styles.HeaderContainer} /> : null
    }
  }, [])

  const renderItem = ({ item }) => {
    if (item.itemType === TITLE.NO_TITLE) {
      return <TourneyListItem tourney={item} onPress={onTourneyPress} />
    } else if (item.itemType === TITLE.SNG_COMPACT) {
      return (
        <SngListComponent
          styles={styles}
          colors={colors}
          onHeaderPress={() => {
            trackCustomEventFirebase(TRACK_EVENTS.SNG_COMPACT_LIST_VIEW_ALL_CLICKED, store.AuthStore,
              { screenName: store.NavigationState?.currentRouteName }
            )
            navigation.navigate('HomeSitAndGo')
          }}
        />
      )
    } else if (item.itemType === TITLE.MY_TOURNEY) {
      if (!store.HomeTourneysListStore?.filterDetails?.searchText) {
        return <MyRegisteredTourneyListCompact registeredTourneyList={registeredTourneyList} lobbyType={lobbyType} />
      } else {
        return null
      }
    } else if (item.itemType === PLOTLINE_WIDGET_TYPE) {
      return <CustomPlotlineWidget testID={item.testID} />
    } else if (item.itemType === TITLE.HIGHLIGHTS) {
      return <TourneyHighlightItem />
    } else {
      return <SectionTitle title={item.itemType} />
    }
  }

  return (
    <View style={styles.Container}>
      <CustomFlashList
        isLoading={isPlaceholderVisible}
        data={data}
        estimatedItemSize={134}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            onRefresh={onRefresh}
            refreshing={isRefreshing}
            progressViewOffset={listType === GAME_LIST_TYPE.TOURNAMENT ? FILTERS_CONTAINER_HEIGHT : 0}
          />
        }
        onScroll={onScrollListener}
        keyExtractor={item => `${item.itemType}-${item.tourneyId}`}
        emptyListTitle={translate('emptyStateMessages.noTournamentsAvailableHeading')}
        emptyListMessage={translate('emptyStateMessages.noTournamentsAvailableText')}
        ListHeaderComponent={HeaderComponent as any}
        ListFooterComponent={Device.isFree || onlyCompleted ? null : FooterComponent}
        loaderComponent={
          config.ENABLE_SHIMMER_PLACEHOLDER
            ? <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
            : null
        }
      />
    </View>
  )
}

export const TourneyList = memo(TourneyListComponent)
