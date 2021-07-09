import React, { FunctionComponent as Component, memo, useMemo } from 'react'
import { Text, View } from 'react-native'
import { styles } from '../../../../components/tourney-list/tourney-list.styles'
import { LayoutProvider, RecyclerView } from '@components'
import { translate } from '@translate'
import { Device } from '@utils'
import { colors, Icon } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { SngListItem } from '../sng-list-item/sng-list-item'

interface SngListProps {
  list?: any
  onRefresh: () => void
  isRefreshing: boolean
  isPlaceholderVisible: boolean,
}

enum TITLE {
  NO_TITLE = -1,
  LATE_REG,
  STARTING_NEXT,
  STARTING_LATER,
  FINISHED
}

const titleDetails = [
  { title: 'Registrations ending soon', icon: 'late-reg-available-icon' },
  { title: 'Starting Soon', icon: 'starting-next-hours-icon' },
  { title: 'Starting later', icon: 'starting-later-icon' },
  { title: 'Started/Finished', icon: 'started-finished-icon' }
]

const ITEM_HEIGHT = 127 + 14 // height + marginVertical
const ITEM_WIDTH = Device.screenWidth // device width - marginHorizontal

const TITLE_HEIGHT = 25 + 8 // height + marginVertical
const TITLE_WIDTH = Device.screenWidth // device width - marginHorizontal

const SngListComponent: Component<SngListProps> = props => {
  const { isPlaceholderVisible, list, isRefreshing, onRefresh } = props
  list.sort((a, b) => {
    if (a.status === b.status) {
      if ([0, 1].includes(+a.status)) {
        const remainingPlayersCountOfA = a.tournamentMaxPlayers - a.playerCount
        const remainingPlayersCountOfB = b.tournamentMaxPlayers - b.playerCount
        return remainingPlayersCountOfA > remainingPlayersCountOfB ? 0 : -1
      }
      return a.startTime - b.startTime ? -1 : 0
    } else {
      return 0
    }
  })
  const navigation = useNavigation()

  const getSectionTitle = (title) => (
    titleDetails[title]
      ? <View style={styles.Content}>
        <Icon name={titleDetails[title].icon} size={20} style={styles.ContentIcon} color={colors.palette.gray52}/>
        <Text style={styles.ContentValue}>{titleDetails[title].title}</Text>
      </View>
      : null
  )

  const renderItem = ({ type, item, index }) => {
    return (
      <>
        { item.itemType === -1
          ? <SngListItem
            maxPlayers={item.maxPlayers}
            tournamentMaxPlayers={item.tournamentMaxPlayers}
            remainingPlayersCount={item.remainingPlayersCount}
            totalValue={item.winAmount}
            totalPlayersCount={item.playerCount}
            minBuyInValue={item.buyIn}
            startTime={item.startTime}
            preset={item.status}
            onPress={() => {
              navigation.navigate('HomeTourneyDetails', {
                tourney: {
                  status: item.status,
                  tourneyId: item.tourneyId,
                  serverId: item.serverId,
                  gameType: item.gameType,
                  serverUrl: item.serverUrl,
                  tourneyName: item.name,
                },
              })
            }}
            timerTournament={item.timerTournament}
            blindIncrementInterval={item.blindIncrementInterval}
            firstRankPrize={item.firstRankPrize}
            gameId={item.gameId}
            isEntryTicket={item.isEntryTicket}
            isPrizeTicket={item.isPrizeTicket}
            prizeTicketsCount={item.prizeTicketsCount}
          />
          : getSectionTitle(item.itemType)
        }
      </>
    )
  }
  const data = useMemo(() => {
    const lateReg = []
    const startingNext = []
    const finished = []

    const titleIndexes = []

    list.forEach((item, index) => {
      if (item.status === 8) {
        lateReg.push({ itemType: TITLE.NO_TITLE, ...item })
      }

      if ([0, 1].includes(item.status)) {
        startingNext.push({ itemType: TITLE.NO_TITLE, ...item })
      }

      if ([3, 5].includes(item.status)) {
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

    if (finished.length) {
      titleIndexes.push(mergedData.length)
      mergedData.push(...[{ itemType: TITLE.FINISHED }, ...finished])
    }

    return mergedData

  }, [list])

  const layoutProvider = useMemo(() => new LayoutProvider(
    (index) => data[index]?.itemType,
    (type, dim) => {
      dim.width = type === TITLE.NO_TITLE ? ITEM_WIDTH : TITLE_WIDTH
      dim.height = type === TITLE.NO_TITLE ? ITEM_HEIGHT : TITLE_HEIGHT
    }), [data])

  return (
    <View style={styles.Container}>
      <RecyclerView
        isLoading={isPlaceholderVisible}
        data={data}
        layoutProvider={layoutProvider}
        renderItem={renderItem}
        isRefreshing={isRefreshing}
        onRefresh={onRefresh}
        emptyListTitle={translate(`emptyStateMessages.noSitAndGosAvailableHeading`)}
        emptyListMessage={translate(`emptyStateMessages.noSitAndGosAvailableText`)}
      />
    </View>
  )
}

export const SngList = memo(SngListComponent)
