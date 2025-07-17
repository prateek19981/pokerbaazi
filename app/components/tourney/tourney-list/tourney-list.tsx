import { SVGS } from '@assets'
import { config } from '@config'
import {
  GAME_LIST_TYPE,
  GameVariants,
  LOBBY_TYPE,
  PLOTLINE_WIDGET_TYPE,
  TOURNEY_LIST_STATUS,
  TOURNEY_LISTING_STATUS,
  TourneyDetailsTabName
} from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

import { colors as defaultThemeColors, useTheme } from '@theme'
import { translate } from '@translate'
import { AudioPlayer, Device, insertPlotlineWidgets, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, FunctionComponent, JSX, memo, useMemo, useRef } from 'react'
import { RefreshControl, View } from 'react-native'

import { FILTERS_CONTAINER_HEIGHT } from '../../../screens/home-tourney/home-tourney.styles'
import { TinyCarouselReanimated } from '../../carousel-reanimated'

import { CustomFlashList } from '../../custom-flash-list'
import { CustomLinearGradient } from '../../custom-linear-gradient'
import { CustomFastText, CustomTouchableOpacity } from '../../custom-native-components'
import { CustomPlotlineWidget } from '../../custom-plotline-widget'
import { CustomShimmerPlaceholder } from '../../custom-shimmer-placeholder'
import { Icon } from '../../icon'
import { SngListCompact } from '../../sng'

import { MyRegisteredTourneyListCompact } from '../my-registered-tourney-list-compact'
import { TourneyHighlightItem } from '../tourney-highlights-item'
import { TourneyListItem } from '../tourney-list-item/tourney-list-item'
import { TOURNEY_CARD_HEIGHT } from '../tourney-list-item/tourney-list-item.styles'
import { TourneysListProps } from './tourney-list.props'
import { makeStyles } from './tourney-list.styles'

enum ITEM_TYPE {
  MY_TOURNEY = -3,
  SNG_COMPACT = -2,
  TOURNEY = -1,
  LATE_REG = 0,
  STARTING_NEXT = 1,
  STARTING_LATER = 2,
  FINISHED = 3,
  HIGHLIGHTS = 4,

  AIC_TOURNEY = 100,
}

const titleDetails = [
  {
    title: 'Late registration available',
    icon: 'late-reg-available-icon',
    lightStyle: {
      background: [
        defaultThemeColors.palette.green0FT40,
        defaultThemeColors.palette.green0FT11,
        defaultThemeColors.palette.transparent,
        defaultThemeColors.palette.transparent
      ],
      color: defaultThemeColors.palette.green0F
    },
    darkStyle: {
      background: [
        defaultThemeColors.palette.green0FT80,
        defaultThemeColors.palette.green0FT11,
        defaultThemeColors.palette.transparent,
        defaultThemeColors.palette.transparent
      ],
      color: defaultThemeColors.palette.greyD3
    }
  },
  {
    title: 'Starting in next 2 hours',
    icon: 'starting-next-hours-icon',
    lightStyle: {
      background: [
        defaultThemeColors.palette.blue04T40,
        defaultThemeColors.palette.blue04T11,
        defaultThemeColors.palette.transparent,
        defaultThemeColors.palette.transparent
      ],
      color: defaultThemeColors.palette.blue04
    },
    darkStyle: {
      background: [
        defaultThemeColors.palette.blue04T90,
        defaultThemeColors.palette.blue04T40,
        defaultThemeColors.palette.transparent,
        defaultThemeColors.palette.transparent
      ],
      color: defaultThemeColors.palette.greyD3
    }
  },
  {
    title: 'Starting later',
    icon: 'starting-later-icon',
    lightStyle: {
      background: [
        defaultThemeColors.palette.blue04T40,
        defaultThemeColors.palette.blue04T11,
        defaultThemeColors.palette.transparent,
        defaultThemeColors.palette.transparent
      ],
      color: defaultThemeColors.palette.blue04
    },
    darkStyle: {
      background: [
        defaultThemeColors.palette.blue04T90,
        defaultThemeColors.palette.blue04T40,
        defaultThemeColors.palette.transparent,
        defaultThemeColors.palette.transparent
      ],
      color: defaultThemeColors.palette.greyD3
    }
  },
  {
    title: 'Started',
    icon: 'started-finished-icon',
    lightStyle: {
      background: [
        defaultThemeColors.palette.redAE40,
        defaultThemeColors.palette.redAE10,
        defaultThemeColors.palette.transparent,
        defaultThemeColors.palette.transparent
      ],
      color: defaultThemeColors.palette.redAE
    },
    darkStyle: {
      background: [
        defaultThemeColors.palette.redAE40,
        defaultThemeColors.palette.redAE10,
        defaultThemeColors.palette.transparent,
        defaultThemeColors.palette.transparent
      ],
      color: defaultThemeColors.palette.greyD3
    }
  }
]

const getItemType = (item: TourneyType): number => {
  if (item.isSubscriptionEnabled) {
    return ITEM_TYPE.AIC_TOURNEY
  }
  return item.itemType || -100
}

const FooterComponent = ({ lobbyType }: { lobbyType: LOBBY_TYPE }): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const onViewCompletedTournaments = useRef(() => {
    navigation.navigate('HomeTourneyFinished', { lobbyType })
  }).current

  return (
    <CustomTouchableOpacity style={styles.FinishedContainer} onPress={onViewCompletedTournaments}>
      <CustomFastText style={styles.FinishedText}>{translate('tourney.viewFinishedTour')}</CustomFastText>
    </CustomTouchableOpacity>
  )
}

interface ISngListComponent {
  onHeaderPress: () => void
}

const SngListComponent: FC<ISngListComponent> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { onHeaderPress } = props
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

const SectionTitle = ({ title }): JSX.Element | null => {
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
        <Icon
          name={titleDetails[title].icon}
          size={20}
          style={styles.ContentIcon}
          color={isDark ? titleDetails[title].darkStyle.color : titleDetails[title].lightStyle.color}
        />
        <CustomFastText
          style={[styles.ContentValue, { color: isDark ? titleDetails[title].darkStyle.color : titleDetails[title].lightStyle.color }]}
        >
          {titleDetails[title].title}
        </CustomFastText>
      </CustomLinearGradient>
    )
  }
  return null
}

const TourneyListComponent: FunctionComponent<TourneysListProps> = (props) => {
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
    isNewListing = false,
    isTicketOtherList = false
  } = props

  const store = useStores()
  const tabFocusedRef = useRef(tabFocused)
  const { plotlineWidgetConfig = {} } = store.AppStaticConfigStore?.plotlineConfig || {}
  const { tournamentListWidgets = [], freeRollListWidgets = [] } = plotlineWidgetConfig
  const STATUS_ENUM = isNewListing ? TOURNEY_LISTING_STATUS : TOURNEY_LIST_STATUS

  // Note: Keep the value of tabFocused in a reference because renderItem is not being re-rendered again, and it keeps the old value of tabFocused.
  tabFocusedRef.current = tabFocused

  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const getSectionWithHighlight = useRef(
    (localTourneyList: any[], isShowHighlight: boolean, tournamentHighlightsConfig: Record<string, any>, itemType: ITEM_TYPE) => {
      const heading: Array<{ itemType: ITEM_TYPE }> = []
      if (localTourneyList.length) {
        heading.push({ itemType })
      }
      let sectionItems: any[] = [...heading, ...localTourneyList]
      if (isShowHighlight) {
        if (tournamentHighlightsConfig?.alignPosition === -1) {
          sectionItems = [{ itemType: ITEM_TYPE.HIGHLIGHTS }, ...heading, ...localTourneyList]
        } else if (tournamentHighlightsConfig?.alignPosition === 0) {
          sectionItems = [...heading, { itemType: ITEM_TYPE.HIGHLIGHTS }, ...localTourneyList]
        } else {
          sectionItems = [...heading, ...localTourneyList, { itemType: ITEM_TYPE.HIGHLIGHTS }]
        }
      }
      return sectionItems
    }
  ).current

  const data = useMemo(() => {
    if (onlyCompleted) {
      return tourneyList.map((item: TourneyType) => ({ itemType: ITEM_TYPE.TOURNEY, ...item }))
    }

    const lateReg: TourneyType[] = []
    const startingNext: TourneyType[] = []
    const startingLater: TourneyType[] = []
    const finished: TourneyType[] = []
    const paused: TourneyType[] = []

    tourneyList.forEach((item: TourneyType) => {
      if (item.status === STATUS_ENUM.LATE_REG) {
        lateReg.push({ itemType: ITEM_TYPE.TOURNEY, ...item })
      }

      if (item.status === STATUS_ENUM.REGISTERING) {
        const toStart = item.startTime - Date.now()
        if (toStart < 7200000) {
          startingNext.push({ itemType: ITEM_TYPE.TOURNEY, ...item })
        } else {
          startingLater.push({ itemType: ITEM_TYPE.TOURNEY, ...item })
        }
      }

      if (item.status === STATUS_ENUM.PAUSED) {
        paused.push({ itemType: ITEM_TYPE.TOURNEY, ...item })
      }

      if (item.status === STATUS_ENUM.ANNOUNCED) {
        startingLater.push({ itemType: ITEM_TYPE.TOURNEY, ...item })
      } else if ([STATUS_ENUM.STARTED, STATUS_ENUM.FINISHED].includes(item.status)) {
        finished.push({ itemType: ITEM_TYPE.TOURNEY, ...item })
      }
    })

    if (isNewListing) {
      finished.sort((a, b) => Number(TOURNEY_LIST_STATUS[a.status]) - Number(TOURNEY_LIST_STATUS[b.status]))
    } else {
      finished.sort((a, b) => Number(a.status) - Number(b.status))
    }

    // TO ADD ALL PAUSED TOURNEY AT TOP OF STARTED_SECTION LIST
    finished.unshift(...paused)

    const mergedData: any[] = []

    const { sitAndGoConfig, tournamentHighlightsConfig } = store.AppStaticConfigStore || {}

    const isShowHighlight = tournamentHighlightsConfig?.showTournamentHighlights

    mergedData.push(
      ...getSectionWithHighlight(
        lateReg,
        isShowHighlight && tournamentHighlightsConfig.sectionId === 'LATE_REG',
        tournamentHighlightsConfig,
        ITEM_TYPE.LATE_REG
      )
    )

    mergedData.push(
      ...getSectionWithHighlight(
        startingNext,
        isShowHighlight && tournamentHighlightsConfig.sectionId === 'STARTING_NEXT',
        tournamentHighlightsConfig,
        ITEM_TYPE.STARTING_NEXT
      )
    )

    mergedData.push(
      ...getSectionWithHighlight(
        startingLater,
        isShowHighlight && tournamentHighlightsConfig.sectionId === 'STARTING_LATER',
        tournamentHighlightsConfig,
        ITEM_TYPE.STARTING_LATER
      )
    )

    mergedData.push(
      ...getSectionWithHighlight(
        finished,
        isShowHighlight && tournamentHighlightsConfig.sectionId === 'STARTED',
        tournamentHighlightsConfig,
        ITEM_TYPE.FINISHED
      )
    )

    if (tourneyList?.length) {
      if (
        (listType === GAME_LIST_TYPE.TOURNAMENT && sitAndGoConfig?.showInTourneyListing) ||
        (listType === GAME_LIST_TYPE.FREE_ROLL && sitAndGoConfig?.showInFreerollListing)
      ) {
        const sngIndex = mergedData.findIndex((item) => item.itemType === ITEM_TYPE.STARTING_NEXT)
        mergedData.splice(sngIndex === -1 ? 0 : sngIndex, 0, { itemType: ITEM_TYPE.SNG_COMPACT })
      }
    }

    // My Tournaments
    if (registeredTourneyList?.length) {
      mergedData.unshift({ itemType: ITEM_TYPE.MY_TOURNEY })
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

  const onTourneyPress = useRef((tourney: TourneyType, initialTabName: TourneyDetailsTabName = TourneyDetailsTabName.DetailsTab) => {
    AudioPlayer.playClickSound()

    if (tabFocusedRef.current) {
      navigation.navigate('HomeTourneyDetails', {
        tourney: {
          tourneyId: tourney.tourneyId,
          serverId: tourney.serverId,
          gameType: tourney.gameType,
          serverUrl: tourney.serverUrl,
          tourneyName: tourney.tourneyName,
          tourneyShortName: tourney.tourneyShortName,
          listType: GAME_LIST_TYPE.TOURNAMENT,
          lobbyId: LOBBY_TYPE.TOURNEY,
          buyIn: tourney.buyIn,
          tourneyCoinType: 1,
          lobbyName: tourney.lobbyName,
          isNGE: tourney.isNGE,
          status: tourney.status,
          trophyIcon: tourney.detailsImg,
          listingImg: tourney.listingImg,
          isMultiDay: tourney.isMultiDay,
          isFinalDay: tourney.isFinalDay,
          parentTournamentId: tourney.parentTournamentId,
          timerTournament: tourney.timerTournament,
          bountyTournament: tourney.bountyTournament,
          isSubscriptionEnabled: tourney.isSubscriptionEnabled,
          subscribedMemberBuyin: tourney.subscribedMemberBuyin,
          tournamentType: tourney?.tournamentType
        },
        initialTabName
      })
    }

    trackCustomEventFirebase(TRACK_EVENTS.TOURNAMENT_SELECTED, store.AuthStore, {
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
      listType: listType || GAME_LIST_TYPE.TOURNAMENT,
      gameType: GameVariants[tourney.gameId]
    })
  }).current

  const HeaderComponent = useMemo(() => {
    if (!store.AppStaticConfigStore?.playStoreHideDetails && banners?.length) {
      return listType === GAME_LIST_TYPE.TOURNAMENT
        ? (
          <View style={styles.HeaderContainer}>
            <TinyCarouselReanimated items={banners} from={listType} showHowToPlay={false} useHorizontalScroll={Device.isAndroid} />
          </View>
        )
        : (
          <TinyCarouselReanimated items={banners} from={listType} showHowToPlay={true} useHorizontalScroll={Device.isAndroid} />
        )
    } else {
      return listType === GAME_LIST_TYPE.TOURNAMENT || listType === GAME_LIST_TYPE.FREE_ROLL
        ? (
          <View style={styles.HeaderContainer} />
        )
        : null
    }
  }, [])

  const onSngHeaderPress = useRef(() => {
    trackCustomEventFirebase(TRACK_EVENTS.SNG_COMPACT_LIST_VIEW_ALL_CLICKED, store.AuthStore, {
      screenName: store.NavigationState?.currentRouteName
    })
    navigation.navigate('HomeSitAndGo')
  }).current

  const renderItem = ({ item }): JSX.Element | null => {
    if (item.itemType === ITEM_TYPE.TOURNEY) {
      return <TourneyListItem tourney={item} onPress={onTourneyPress} isNewListing={isNewListing} />
    } else if (item.itemType === ITEM_TYPE.SNG_COMPACT) {
      return <SngListComponent onHeaderPress={onSngHeaderPress} />
    } else if (item.itemType === ITEM_TYPE.MY_TOURNEY) {
      if (!store.HomeTourneysListStore?.filterDetails?.searchText && registeredTourneyList?.length) {
        return <MyRegisteredTourneyListCompact registeredTourneyList={registeredTourneyList} lobbyType={lobbyType} isNewListing={isNewListing} />
      } else {
        return null
      }
    } else if (item.itemType === PLOTLINE_WIDGET_TYPE) {
      return <CustomPlotlineWidget testID={item.testID} />
    } else if (item.itemType === ITEM_TYPE.HIGHLIGHTS) {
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
        estimatedItemSize={TOURNEY_CARD_HEIGHT}
        renderItem={renderItem}
        getItemType={getItemType}
        refreshControl={
          <RefreshControl
            onRefresh={onRefresh}
            refreshing={isRefreshing}
            progressViewOffset={listType === GAME_LIST_TYPE.TOURNAMENT ? FILTERS_CONTAINER_HEIGHT : 0}
          />
        }
        onScroll={onScrollListener}
        keyExtractor={(item) => `${item.itemType}-${item.tourneyId}`}
        emptyListTitle={translate('emptyStateMessages.noTournamentsAvailableHeading')}
        emptyListMessage={translate('emptyStateMessages.noTournamentsAvailableText')}
        ListHeaderComponent={HeaderComponent as JSX.Element}
        ListFooterComponent={Device.isFree || onlyCompleted || isTicketOtherList ? null : <FooterComponent lobbyType={lobbyType} />}
        loaderComponent={
          config.ENABLE_SHIMMER_PLACEHOLDER
            ? (
              <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={[styles.ShimmerPlaceholderContainer, isTicketOtherList && styles.ShimmerPlaceholderPadding]} />
            )
            : null
        }
      />
    </View>
  )
}

export const TourneyList = memo(TourneyListComponent)
