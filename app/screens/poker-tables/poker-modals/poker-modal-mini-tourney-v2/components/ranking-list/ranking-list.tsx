import { Device } from '@baazi-games/rn-utils-device'

import { CustomFastText, CustomFlashList } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { PokerTableType, useStores } from '@models'
import React, { FunctionComponent, JSX, memo, useCallback, useMemo, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { FadeInDown } from 'react-native-reanimated'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { RankingListRow } from '../ranking-list-row/ranking-list-row'
import { ITEM_HEIGHT } from '../ranking-list-row/ranking-list-row.styles'

import { styles } from './ranking-list.styles'

const EmptyList = (): JSX.Element => <CustomFastText style={styles.EmptyList}>No records available</CustomFastText>

const ListHeader = ({ isBounty }): JSX.Element => (
  <View style={styles.ListHeader}>
    <CustomFastText style={styles.RankHeader}>Rank</CustomFastText>
    <CustomFastText style={styles.NameHeader}>Name</CustomFastText>
    <CustomFastText style={styles.ChipHeader}>Chip-stack</CustomFastText>
    {isBounty && <CustomFastText style={styles.BountyHeader}>Bounty</CustomFastText>}
  </View>
)
const getIsSelfUser = (userNickname: string, userName: string | undefined): boolean => {

  const indexOfReentry = userName?.indexOf('(') || -1
  return (
    userName?.toLowerCase() === userNickname.toLowerCase() ||
    (indexOfReentry > 0 && userName?.substring(0, indexOfReentry).toLowerCase() === userNickname.toLowerCase())
  )
}

const RankRowContainer = Device.isIOS ? Reanimated.View : View

interface RankingListProps {
  /**
   *  bounty = true for having bounty in ranking-list
   */
  isBounty: boolean
  playerEntriesList?: ObjectType[]
  lateRegAvailable?: boolean
  prizeList?: ObjectType[]
  winnerList?: ObjectType[]
  startingStake?: number
  remainingPlayers?: number
  status?: number
  onTablePress: (tableId: string, roomId: string) => Promise<void>
}

export const RankingList: FunctionComponent<RankingListProps> = memo((props) => {
  const {
    isBounty,
    playerEntriesList,
    lateRegAvailable,
    prizeList,
    winnerList,
    remainingPlayers,
    status,
    onTablePress,
    startingStake
  } = props

  const store = useStores()
  const table: PokerTableType | null = store.PokerTables.activeTable as PokerTableType
  const gameState = table?.c?.gameState || {}
  const showPrize =
    Number(status) === TOURNEY_LIST_STATUS.FINISHED || (!lateRegAvailable && Number(remainingPlayers) <= (prizeList?.length || 0))
  const [selfItem, setSelfItem] = useState<ObjectType | null | undefined>(null)

  const playerItemUserIndex: number = useMemo(() => playerEntriesList?.findIndex((item: ObjectType) =>
    getIsSelfUser(store.AuthStore.userNickname || '', item.userName ? String(item.userName) : '')
  ) ?? -1, [playerEntriesList])

  const renderItem = useCallback(({ item }): JSX.Element => {
    const isHighlight = getIsSelfUser(store.AuthStore.userNickname || '', item.userName || '')

    let userPrize: ObjectType | null | undefined = null
    if (showPrize) {
      if (status === TOURNEY_LIST_STATUS.FINISHED) {
        userPrize = winnerList?.find((prize: ObjectType) => Number(item.rank) === Number(prize.rank))
      } else if (Number(item.status === 0)) {
        userPrize = prizeList?.find((prize: ObjectType) => Number(item.rank) === Number(prize.rank))
      }
    }

    const isBusted = table.newGameEngine ? item.walletAmount === 0 : item.status === 0 && item.walletAmount === 0
    const showTableIcon = !userPrize && !isBusted && item.tableId

    if ((item.status === TOURNEY_LIST_STATUS.REGISTERING || item.status === TOURNEY_LIST_STATUS.LATE_REG) && !(item.walletAmount > 0) && !isBusted) {
      item.walletAmount = startingStake || 0
    }

    const walletAmount = PokerGameUtils.getFormattedGameBalance(item.walletAmount, gameState?.gameBigBlind, table?.isStackBB, true)

    return (
      <RankingListRow
        item={item}
        isHighlight={isHighlight}
        isBounty={isBounty}
        walletAmount={walletAmount}
        showTableIcon={showTableIcon}
        userPrize={userPrize}
        isBusted={isBusted}
        onTablePress={onTablePress}
      />
    )
  }, [startingStake, isBounty, showPrize, status, prizeList, winnerList])

  const StickySelfRow = useMemo(() => {
    if (selfItem) {
      return (
        <RankRowContainer entering={Device.isIOS ? FadeInDown : undefined} style={styles.StickyContainer}>
          {renderItem({ item: selfItem })}
        </RankRowContainer>
      )
    }
    return null
  }, [renderItem, selfItem])

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    const currentUserIndex = viewableItems.findIndex((item: { item: { userName: string } }) =>
      getIsSelfUser(store.AuthStore.userNickname || '', item.item?.userName || '')
    )
    if (currentUserIndex > -1) {
      setSelfItem(null)
    } else {
      if (playerItemUserIndex > -1) {
        setSelfItem(playerEntriesList?.[playerItemUserIndex])
      } else {
        setSelfItem(null)
      }
    }
  }, [playerEntriesList, playerItemUserIndex])

  return (
    <>
      <ListHeader isBounty={isBounty} />
      <CustomFlashList
        initialScrollIndex={playerItemUserIndex > 5 ? playerItemUserIndex - 2 : 0}
        data={playerEntriesList || []}
        renderItem={renderItem}
        estimatedItemSize={ITEM_HEIGHT}
        keyExtractor={(item, index) => item.userName + index}
        ListEmptyComponent={EmptyList}
        containerStyle={styles.ListContainer}
        contentContainerStyle={styles.FlashListContentContainer}
        onViewableItemsChanged={onViewableItemsChanged}
      />
      {StickySelfRow}
    </>
  )
})
