import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomFlashList } from '@components'
import { useStores } from '@models'

import { styles } from './ranking-list.styles'
import { RankingListProps } from './ranking-list.props'
import { RankingListRow } from '../ranking-list-row/ranking-list-row'
import { TOURNEY_LIST_STATUS } from '@constants'
import { ITEM_HEIGHT } from '../ranking-list-row/ranking-list-row.styles'
import { PokerGameUtils } from '../../../../poker-table-main/utils'

const EmptyList = () => (
  <CustomFastText style={styles.EmptyList}>No records available</CustomFastText>
)

export const RankingList: FunctionComponent<RankingListProps> = memo((props) => {
  const { isBounty, playerEntriesList, lateRegAvailable, prizeList, remainingPlayers, status, onTablePress } = props
  const store = useStores()
  const table = store.PokerTables.activeTable
  const gameState = table?.c?.gameState || {}
  const showPrize = Number(status) === TOURNEY_LIST_STATUS.FINISHED || (!lateRegAvailable && remainingPlayers <= prizeList?.length)

  const ListHeader = () => {
    return (
      <View style={styles.ListHeader}>
        <CustomFastText style={styles.RankHeader}>Rank</CustomFastText>
        <CustomFastText style={styles.NameHeader}>Name</CustomFastText>
        <CustomFastText style={styles.ChipHeader}>Chip-stack</CustomFastText>
        {isBounty && (
          <CustomFastText style={styles.BountyHeader}>Bounty</CustomFastText>
        )}
      </View>
    )
  }

  const renderItem = ({ item }) => {
    const indexOfReentry = item.userName.indexOf("(")
    const isHighlight = (
      (item.userName.toLowerCase() === store.AuthStore.userNickname.toLowerCase()) ||
      (indexOfReentry > 0 && item.userName.substring(0, indexOfReentry).toLowerCase() === store.AuthStore.userNickname.toLowerCase())
    )

    let userPrize = null
    if (showPrize) {
      if (status === TOURNEY_LIST_STATUS.FINISHED) {
        userPrize = prizeList?.find(prize => Number(item.rank) === Number(prize.rank))
      } else if (Number(item.status === 0)) {
        userPrize = prizeList?.find(prize => Number(item.rank) === Number(prize.rank))
      }
    }
    const isBusted = item.status === 0 && item.walletAmount === 0
    const showTableIcon = !userPrize && !isBusted && item.tableId

    return (
      <RankingListRow
        item={item}
        isHighlight={isHighlight}
        isBounty={isBounty}
        walletAmount={PokerGameUtils.getFormattedGameBalance(item.walletAmount, gameState?.gameBigBlind, table?.isStackBB)}
        showTableIcon={showTableIcon}
        userPrize={userPrize}
        isBusted={isBusted}
        onTablePress={onTablePress}
      />
    )
  }

  return (
    <>
      <ListHeader />
      <CustomFlashList
        data={playerEntriesList || []}
        renderItem={renderItem}
        estimatedItemSize={ITEM_HEIGHT}
        keyExtractor={(item, index) => item.userName + index}
        ListEmptyComponent={EmptyList}
        containerStyle={styles.ListContainer}
        contentContainerStyle={styles.FlashListContentContainer}
      />
    </>
  )
})
