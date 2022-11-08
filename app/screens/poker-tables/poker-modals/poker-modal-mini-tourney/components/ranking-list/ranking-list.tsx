import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'

import { CustomText } from '@components'
import { useStores } from '@models'

import { styles } from './ranking-list.styles'
import { RankingListProps } from './ranking-list.props'
import { RankingListRow } from '../ranking-list-row/ranking-list-row'
import { TOURNEY_LIST_STATUS } from '@constants'

const ITEM_HEIGHT = 40
// const ITEM_WIDTH = Device.screenWidth * 0.8

export const RankingList: FunctionComponent<RankingListProps> = memo((props) => {
  const { isBounty, playerEntriesList, lateRegAvailable, prizeList, remainingPlayers, status, onTablePress, tableList } = props
  const store = useStores()
  const table = store.PokerTables.activeTable
  const gameState = table?.c?.gameState || {}
  const showPrize = Number(status) === TOURNEY_LIST_STATUS.FINISHED || (!lateRegAvailable && remainingPlayers <= prizeList?.length)

  const ListHeader = () => {
    return (
      <View style={styles.ListHeader}>
        <CustomText style={styles.RankHeader}>Rank</CustomText>
        <CustomText style={styles.NameHeader}>Name</CustomText>
        <CustomText style={styles.ChipHeader}>Chip-stack</CustomText>
        {isBounty && (
          <CustomText style={styles.BountyHeader}>Bounty</CustomText>
        )}
      </View>
    )
  }

  const renderItems = ({ item }) => {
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
    const showTableIcon = !userPrize && !isBusted

    let tableId = null
    if (showTableIcon) {
      const userTableInfo = tableList?.find((tableInfo) =>
        tableInfo?.tournamentUsers?.find((userInfo) => userInfo.userId === item.userId),
      )
      if (userTableInfo) {
        tableId = userTableInfo.tableId
      }
    }

    return (
      <RankingListRow
        item={item}
        isHighlight={isHighlight}
        isBounty={isBounty}
        walletAmount={store.PokerTables.getFormattedBalance(item.walletAmount, gameState?.gameBigBlind, gameState?.isTourney) || '-'}
        showTableIcon={showTableIcon}
        userPrize={userPrize}
        isBusted={isBusted}
        onTablePress={onTablePress}
        tableId={tableId}
      />
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <>
      <ListHeader/>
      <FlatList
        data={playerEntriesList}
        keyExtractor={(item, index) => item.userName + index}
        renderItem={renderItems}
        ListEmptyComponent={() => <CustomText style={styles.EmptyList}>No records available !</CustomText>}
        initialNumToRender={8}
        style={styles.ListContainer}
        getItemLayout={getItemLayout}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={<View style={styles.ListFooter}/>}
      />
    </>
  )

  // const layoutProvider = useMemo(() => new LayoutProvider(
  //   (index) => index,
  //   (type, dim) => {
  //     dim.width = ITEM_WIDTH
  //     dim.height = ITEM_HEIGHT
  //   }), [playerEntriesList])

  // return (
  //   <>
  //     <ListHeader/>
  //      <RecyclerView
  //       data={playerEntriesList}
  //       renderItem={renderItems}
  //       layoutProvider={layoutProvider}
  //       ListEmptyComponent={() =>
  //         <View style={styles.ListContainer}>
  //           <CustomText style={styles.EmptyList}>No records available !</CustomText>
  //         </View>
  //       }
  //       containerStyle={styles.ListContainer}
  //      />
  //   </>
  // )
})
