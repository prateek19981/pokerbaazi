import React, { FunctionComponent, memo, useMemo, useRef } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { Icon, useTheme } from '@theme'
import { AudioPlayer, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'

import { TourneyListItem } from '../tourney-list-item'

import { makeStyles } from './tourney-list.styles'
import { TourneysListProps } from './tourney-list.props'
import { CustomFlashList } from '../custom-flash-list'
import { TinyCarousel } from '../tiny-carousel'

enum TITLE {
  NO_TITLE = -1,
  LATE_REG,
  STARTING_NEXT,
  STARTING_LATER,
  FINISHED
}

const titleDetails = [
  { title: 'Late registration available', icon: 'late-reg-available-icon' },
  { title: 'Starting in next 2 hours', icon: 'starting-next-hours-icon' },
  { title: 'Starting later', icon: 'starting-later-icon' },
  { title: 'Started/Finished', icon: 'started-finished-icon' }
]

const TourneyListComponent: FunctionComponent<TourneysListProps> = props => {
  const { tourneyList = [], onRefresh, isRefreshing, isPlaceholderVisible, tabFocused, banners, listType } = props

  const store = useStores()
  const tabFocusedRef = useRef(tabFocused)

  // Note: Keep the value of tabFocused in a reference because renderItem is not being re-rendered again, and it keeps the old value of tabFocused.
  if (tabFocusedRef.current !== tabFocused) {
    tabFocusedRef.current = tabFocused
  }

  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const titleIndexes = []

  const data = useMemo(() => {
    const lateReg = []
    const startingNext = []
    const startingLater = []
    const finished = []

    tourneyList.forEach((item) => {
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

    const mergedData = []

    if (lateReg.length) {
      titleIndexes.push(mergedData.length)
      mergedData.push(...[{ itemType: TITLE.LATE_REG }, ...lateReg])
    }

    if (startingNext.length) {
      titleIndexes.push(mergedData.length)
      mergedData.push(...[{ itemType: TITLE.STARTING_NEXT }, ...startingNext])
    }

    if (startingLater.length) {
      titleIndexes.push(mergedData.length)
      mergedData.push(...[{ itemType: TITLE.STARTING_LATER }, ...startingLater])
    }

    if (finished.length) {
      titleIndexes.push(mergedData.length)
      mergedData.push(...[{ itemType: TITLE.FINISHED }, ...finished])
    }

    return mergedData

  }, [tourneyList])

  const getSectionTitle = (title) => (
    titleDetails[title]
      ? <View style={styles.Content}>
        <Icon name={titleDetails[title].icon} size={20} style={styles.ContentIcon} color={colors.tournamentSectionHeaderIconColor}/>
        <Text style={styles.ContentValue}>{titleDetails[title].title}</Text>
      </View>
      : null
  )

  const onTourneyPress = useRef((tourney) => {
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
        isWinTheButtonTournament: tourney.winTheButtons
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
        },
      })
    }
  }).current

  const ListHeader = () => {
    if (!store.AppStaticConfigStore.playStoreHideDetails && banners?.length) {
      return (
        <TinyCarousel tournamentBanners={banners} from={listType} />
      )
    } else {
      return null
    }
  }

  const renderItem = ({ item }) => {
    return (
      <>
        { item.itemType === -1
          ? <TourneyListItem tourney={item} onPress={onTourneyPress} />
          : getSectionTitle(item.itemType)
        }
      </>
    )
  }

  return (
    <View style={styles.Container}>
      <ListHeader/>
      <CustomFlashList
        isLoading={isPlaceholderVisible}
        data={data}
        renderItem={renderItem}
        isRefreshing={isRefreshing}
        onRefresh={onRefresh}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        emptyListTitle={translate(`emptyStateMessages.noTournamentsAvailableHeading`)}
        emptyListMessage={translate(`emptyStateMessages.noTournamentsAvailableText`)}
      />
    </View>
  )
}

export const TourneyList = memo(TourneyListComponent)
