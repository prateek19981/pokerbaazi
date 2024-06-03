import React, { FunctionComponent, memo, useCallback, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { SngListCompactItem } from '@components'
import { AudioPlayer, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { GameVariants, LOBBY_TYPE, GAME_LIST_TYPE } from '@constants'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { SVGS } from '@assets'

import { CustomFastText, CustomTouchableOpacity } from '@components'
import { CustomShimmerPlaceholder } from '@components'
import { CustomHorizontalList } from '@components'
import { TourneyListItemV2 } from '../tourney-list-item'

import { makeStyles } from './my-registered-tourney-list-compact.styles'

interface MyRegisteredTourneyListCompactProps {
  showCustomScrollbar?: boolean
  registeredTourneyList: any
  isSng?: boolean
  lobbyType?: number
}

const EmptyListComponent = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return config.ENABLE_SHIMMER_PLACEHOLDER
    ? <CustomShimmerPlaceholder style={styles.ShimmerStyle} count={2} containerStyle={styles.ShimmerContainer} />
    : (
      <View style={styles.ShimmerContainer}>
        <View style={styles.ShimmerStyle} />
        <View style={styles.ShimmerStyle} />
      </View>
    )
}

const SectionHeader = ({ onPress, title }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.SectionHeader}>
      <View testID="games-lobby-tournaments-my-tournaments-title" style={styles.SectionHeaderTextContainer}>
        <CustomFastText style={styles.SectionMainTitle}>{title}</CustomFastText>
      </View>
      <CustomTouchableOpacity testID="games-lobby-tournaments-my-tournaments-view-all" onPress={onPress}>
        <View style={styles.SectionHeaderRedirectionContainer}>
          <CustomFastText style={styles.SectionRedirectionText}>View All</CustomFastText>
          <SVGS.ArrowLongRight fill={colors.inverseBlackWhiteColor} width={20} />
        </View>
      </CustomTouchableOpacity>
    </View>
  )
}

export const MyRegisteredTourneyListCompactComponent: FunctionComponent<MyRegisteredTourneyListCompactProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()

  const {
    showCustomScrollbar = true,
    registeredTourneyList,
    isSng = false,
    lobbyType = LOBBY_TYPE.TOURNEY
  } = props

  const clickEventName = useMemo(() => isSng ? TRACK_EVENTS.MY_SNG_COMPACT_LIST_TOURNEY_CLICKED : TRACK_EVENTS.MY_TOURNEY_COMPACT_LIST_TOURNEY_CLICKED, [isSng])

  const viewAllClickEventName = useMemo(() => isSng ? TRACK_EVENTS.MY_SNG_COMPACT_LIST_VIEW_ALL_CLICKED : TRACK_EVENTS.MY_TOURNEY_COMPACT_LIST_VIEW_ALL_CLICKED, [isSng])

  const title = useMemo(() => isSng ? 'My Sit & Go`s' : 'My Tournaments', [isSng])

  const onTourneyPress = useRef((tourney: TourneyType) => {
    AudioPlayer.playClickSound()
    trackCustomEventFirebase(clickEventName, store.AuthStore,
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
        lobbyId: LOBBY_TYPE.TOURNEY,
        gameType: GameVariants[tourney.gameId]
      }
    )
    navigation.navigate('HomeTourneyDetails', {
      tourney: {
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        tourneyShortName: tourney.tourneyShortName,
        lobbyId: LOBBY_TYPE.TOURNEY,
        lobbyName: tourney.lobbyName,
        buyIn: tourney.buyIn,
        tourneyCoinType: 1,
        listType: GAME_LIST_TYPE.TOURNAMENT,
        isNGE: tourney.isNGE
      }
    })
  }).current

  const renderItem = useCallback(({ item }) => {
    if (isSng) {
      return <SngListCompactItem tourney={item} onPress={onTourneyPress} isMyTourney={true} />
    } else {
      return <TourneyListItemV2 tourney={item} onPress={onTourneyPress} style={styles.TourneyStyle} />
    }
  }, [])

  const onPress = useCallback(() => {
    trackCustomEventFirebase(viewAllClickEventName, store.AuthStore,
      { screenName: store.NavigationState.currentRouteName }
    )
    navigation.navigate('HomeTourneyRegisteredV2', { lobbyType, uri: '', registeredTourneyList })
  }, [registeredTourneyList])

  if (!registeredTourneyList?.length) {
    return null
  }

  return (
    <View style={styles.SectionContainer}>
      <SectionHeader onPress={onPress} title={title} />
      <CustomHorizontalList
        testID="games-lobby-tournaments-my-tourney-compact-horizontal-list"
        keyExtractor={(_, index) => `MY_TOURNAMENT-${String(index)}`}
        containerStyle={styles.SectionBannerContainer}
        contentContainerStyle={styles.ScrollableView}
        scrollEnabled={true}
        data={registeredTourneyList}
        renderItem={renderItem}
        ListEmptyComponent={EmptyListComponent}
        showIndicator={showCustomScrollbar && registeredTourneyList?.length > 1}
      />
    </View>
  )
}

export const MyRegisteredTourneyListCompact = memo(MyRegisteredTourneyListCompactComponent)
