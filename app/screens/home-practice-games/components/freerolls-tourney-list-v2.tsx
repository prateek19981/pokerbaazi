import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomFastText, CustomLinearGradient, CustomTouchableOpacity, GenericErrorLottie, Icon, TinyCarouselReanimated } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { AudioPlayer, Device, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

import { GAME_LIST_TYPE, GameVariants, TOURNEY_LISTING_STATUS } from '@constants'
import { useQuery } from '@apollo/client'
import { GET_FREEROLL_LIST } from '../graphql-query'
import { SectionList } from 'react-native'
import { TourneyListItemV2 } from '../../home-tourney-v2/components/tourney-list-item'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { useTheme, colors } from '@theme'
import { deepClone } from '@services'
import { makeStyles } from '../home-practice-games.styles'
import { cloneDeep } from '@apollo/client/utilities'
import { ITouney, LobbyType, Tab } from '../../home-tourney-v2/constants'
import { View } from 'react-native'
import { MyRegisteredTourneyListCompact } from '../../home-tourney-v2/components/registered-tourney-list/my-registered-tourney-list-compact'

interface FreerollsTourneyListProps {
  navigation: any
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

const TourneyListing = [
  {
    title: 'LATE_REG',
    data: []
  },
  {
    title: 'STARTING_NEXT',
    data: []
  },
  {
    title: 'STARTING_LATER',
    data: []
  },
  {
    title: 'ANNOUNCED',
    data: []
  },
  {
    title: 'STARTED',
    data: []
  },
  {
    title: 'FINISHED',
    data: []
  }
]

const TITLE = {
  MY_TOURNEY: -3,
  SNG_COMPACT: -2,
  NO_TITLE: -1,
  LATE_REG: 0,
  STARTING_NEXT: 1,
  STARTING_LATER: 2,
  STARTED: 3
}

export const FreerollsTourneyListV2: React.FunctionComponent<FreerollsTourneyListProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const showBanners = store.AppStaticConfigStore.practiceGamesConfig?.showBanners && !store.AppStaticConfigStore.playStoreHideDetails
  const filterOGETourneys = !!store.AppStaticConfigStore.tournamentConfig?.graphQLOnlyOGEListing
  const [freeRollListing, setFreeRollListing] = useState(deepClone(TourneyListing))
  const { data, loading, error, refetch } = useQuery(GET_FREEROLL_LIST, {
    variables: {
      Tab: Tab.ALL
    }
  })
  const registeredTourneyList = data?.listTournaments?.tournamentList[TOURNEY_LISTING_STATUS.REGISTERED]

  useEffect(() => {
    if (data && Object.keys(data?.listTournaments?.tournamentList)?.length > 0) {
      const newForm = cloneDeep(TourneyListing)
      Object.keys(data?.listTournaments?.tournamentList).forEach(tourneyListSection => {
        if (data?.listTournaments?.tournamentList[tourneyListSection]) {
          const listingIndex = newForm.findIndex(item => item.title === tourneyListSection)
          if (listingIndex > -1)
            newForm[listingIndex].data = filterOGETourneys ? data?.listTournaments?.tournamentList[tourneyListSection].filter(tourney => tourney.isNGE === false) : data?.listTournaments?.tournamentList[tourneyListSection]
        }
      })
      setFreeRollListing(newForm)
    }
  }, [data])

  const onTourneyPress = useRef((tourney: ITouney) => {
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
        listType: GAME_LIST_TYPE.FREE_ROLL,
        gameType: GameVariants[tourney.gameId]
      }
    )
    navigation.navigate('HomeTourneyDetails', {
      tourney: {
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        tourneyShortName: tourney.tourneyShortName,
        listType: GAME_LIST_TYPE.FREE_ROLL,
        buyIn: tourney.buyIn,
        tourneyCoinType: 1,
        lobbyName: tourney.lobbyName,
        isNGE: tourney.isNGE
      }
    })
  }).current
  const renderItem = useRef(({ item }) => <TourneyListItemV2 tourney={item} onPress={onTourneyPress} />).current
  const HeaderComponent = useMemo(() => {
    if (showBanners && !store.AppStaticConfigStore.playStoreHideDetails && store?.AppConfigStore?.freeRollList?.length) {
      return <>
        <TinyCarouselReanimated items={store?.AppConfigStore?.freeRollList} from={GAME_LIST_TYPE.FREE_ROLL} showHowToPlay={true} useHorizontalScroll={Device.isAndroid}/>
        <MyRegisteredTourneyListCompact registeredTourneyList={registeredTourneyList} />
      </>
    }
    return <MyRegisteredTourneyListCompact registeredTourneyList={registeredTourneyList} />
  }, [registeredTourneyList, showBanners, store?.AppConfigStore?.freeRollList, store.AppStaticConfigStore.playStoreHideDetails])

  const FooterComponent = useMemo(() => {
    const onViewCompletedTournaments = () => {
      navigation.navigate('HomeTourneyFinished', { lobbyType: LobbyType.FREEROLL })
    }
    return (
      <CustomTouchableOpacity style={styles.FinishedContainer} onPress={onViewCompletedTournaments}>
        <CustomFastText style={styles.FinishedText}>{translate('tourney.viewFinishedTour')}</CustomFastText>
      </CustomTouchableOpacity>
    )
  }, [])
  const listHeaderComponent = ({ tourneyListSection }) => {
    if (titleDetails[tourneyListSection]) {
      return (
        <CustomLinearGradient
          testID={`games-lobby-tournaments-section-header-${tourneyListSection}`}
          colors={titleDetails[tourneyListSection].lightStyle.background }
          useAngle={true}
          angle={90}
          style={styles.Content}
        >
          <Icon name={titleDetails[tourneyListSection].icon}
            size={20}
            style={styles.ContentIcon}
            color={titleDetails[tourneyListSection].lightStyle.color} />
          <CustomFastText style={[styles.ContentValue, { color: titleDetails[tourneyListSection].lightStyle.color }]}>{titleDetails[tourneyListSection].title}</CustomFastText>
        </CustomLinearGradient>
      )
    }
    return null
  }

  const MemoisedHeader = memo(listHeaderComponent)

  const emptyListMessage = () => (
    <View style={styles.FlashListEmptyView}>
      <GenericErrorLottie
        title={translate('emptyStateMessages.noTournamentsAvailableHeading')}
        detail={translate('emptyStateMessages.noTournamentsAvailableText')}
        lottieSource={images.image_no_results}
        isLottie={false}
        isImage
      />
    </View>
  )

  useFocusEffect(
    useCallback(() => {
      refetch()
    }, [])
  )

  return (
    <>
      {
        error
          ? <GenericErrorLottie
            detail={translate('emptyStateMessages.noInternetAvailable')}
            actionText={translate('emptyStateMessages.actionTextTryAgain')}
            lottieSource={images.image_no_internet}
            onPress={() => refetch()}
            isLottie={false}
            isImage={true}
          />
          : (
            <SectionList
              style={styles.FreeRollListContainer}
              sections={freeRollListing}
              keyExtractor={item => `${item.itemType}-${item.tourneyId}`}
              renderItem={renderItem}
              renderSectionHeader={({section: {title, data}}) => (
                data && data?.length > 0 ? <MemoisedHeader tourneyListSection={TITLE[title]} /> : null
              )}
              onRefresh={refetch}
              refreshing={loading}
              ListHeaderComponent={HeaderComponent}
              ListFooterComponent={FooterComponent}
              stickySectionHeadersEnabled={false}
              ListEmptyComponent={memo(emptyListMessage)}
            />
          )
      }
    </>
  )
})
