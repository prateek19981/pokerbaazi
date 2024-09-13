import React, { FunctionComponent, memo, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomFlashList } from '@components'
import { useStores } from '@models'

import { styles } from './ranking-list.styles'
import { RankingListProps } from './ranking-list.props'
import { RankingListRow } from '../ranking-list-row/ranking-list-row'
import { TOURNEY_LIST_STATUS } from '@constants'
import { ITEM_HEIGHT } from '../ranking-list-row/ranking-list-row.styles'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { Device } from '@baazi-games/rn-utils-device'
import Reanimated, { FadeInDown } from 'react-native-reanimated'

const EmptyList = () => (
  <CustomFastText style={styles.EmptyList}>No records available</CustomFastText>
)

const ListHeader = ({ isBounty }) => (
  <View style={styles.ListHeader}>
    <CustomFastText style={styles.RankHeader}>Rank</CustomFastText>
    <CustomFastText style={styles.NameHeader}>Name</CustomFastText>
    <CustomFastText style={styles.ChipHeader}>Chip-stack</CustomFastText>
    {isBounty && (
      <CustomFastText style={styles.BountyHeader}>Bounty</CustomFastText>
    )}
  </View>
)
const getIsSelfUser = (userNickname: string, userName: string) => {

  const indexOfReentry = userName.indexOf('(')
  return (
    (userName.toLowerCase() === userNickname.toLowerCase()) ||
    (indexOfReentry > 0 && userName.substring(0, indexOfReentry).toLowerCase() === userNickname.toLowerCase())
  )
}

export const RankingList: FunctionComponent<RankingListProps> = memo((props) => {
  const { isBounty, playerEntriesList, lateRegAvailable, prizeList, winnerList, remainingPlayers, status, onTablePress, startingStake } =
    props
  const store = useStores()
  const table = store.PokerTables.activeTable
  const gameState = table?.c?.gameState || {}
  const showPrize = Number(status) === TOURNEY_LIST_STATUS.FINISHED || (!lateRegAvailable && remainingPlayers <= prizeList?.length)
  const [selfItem, setSelfItem] = useState(null)

  const renderItem = ({ item }) => {
    const isHighlight = getIsSelfUser(store.AuthStore.userNickname || '', item.userName || '')

    let userPrize = null
    if (showPrize) {
      if (status === TOURNEY_LIST_STATUS.FINISHED) {
        userPrize = winnerList?.find((prize) => Number(item.rank) === Number(prize.rank))
      } else if (Number(item.status === 0)) {
        userPrize = prizeList?.find(prize => Number(item.rank) === Number(prize.rank))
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
  }

  const StickySelfRow = useMemo(() => {
    const Container = Device.isIOS ? Reanimated.View : View
    if (selfItem) {
      return (
        <Container entering={Device.isIOS ? FadeInDown : null} style={styles.StickyContainer}>
          {renderItem({ item: selfItem })}
        </Container>
      )
    }
    return null
  }, [selfItem])

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    const currentUserIndex = viewableItems.findIndex((item) => getIsSelfUser(store.AuthStore.userNickname || '', item.item?.userName || ''))
    if (currentUserIndex > -1) {
      setSelfItem(null)
    } else {
      const playerItemUserIndex = playerEntriesList.findIndex((item) => getIsSelfUser(store.AuthStore.userNickname || '', item.userName || ''))
      if (playerItemUserIndex > -1) {
        setSelfItem(playerEntriesList[playerItemUserIndex])
      } else {
        setSelfItem(null)
      }
    }
  }).current

  return (
    <>
      <ListHeader isBounty={isBounty} />
      <CustomFlashList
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
