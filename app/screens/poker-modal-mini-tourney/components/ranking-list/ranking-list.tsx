import React, { FunctionComponent as Component, memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './ranking-list.styles'
import { FlatList } from 'react-native-gesture-handler'
import { RankingListProps } from './ranking-list.props'
import { convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'
import { useGameState } from '../../../poker-table-main/poker-table-main-state'

const ITEM_HEIGHT = 40

export const RankingList: Component<RankingListProps> = memo((props) => {
  const { isBounty, playerEntriesList } = props
  const store = useStores()
  const table = store.PokerTables.activeTable
  const gameState = useGameState(table?.roomId)
  const ListHeader = () => {
    return (
      <View style={styles.ListHeader}>
        <Text style={styles.RankHeader}>Rank</Text>
        <Text style={styles.NameHeader}>Name</Text>
        <Text style={styles.ChipHeader}>Chip-stack</Text>
        {isBounty && (
          <Text style={styles.BountyHeader}>Bounty</Text>
        )}
      </View>
    )
  }

  const renderItems = ({ item }) => {
    const indexOfReentry = item.userName.indexOf("(")
    const isHighlight = (
      (item.userName.toLowerCase() === store.AuthDetails.userNickname.toLowerCase()) ||
      (indexOfReentry > 0 && item.userName.substring(0, indexOfReentry).toLowerCase() === store.AuthDetails.userNickname.toLowerCase())
    )
    return (
      <TouchableOpacity style={styles.SubContainer} activeOpacity={1}>
        <Text style={[styles.RankLabel, isHighlight && styles.HighlightText]}>{item.rank || '-'}</Text>
        <Text style={[styles.UsernameLabel, isHighlight && styles.HighlightText]}>{item.userName || '-'}</Text>
        <Text style={[styles.WalletLabel, isHighlight && styles.HighlightText]}>{store.PokerTables.getFormattedBalance(item.walletAmount, gameState.state?.gameBigBlind, gameState.state?.isTourney) || '-'}</Text>
        {isBounty && <Text style={styles.BountyLabel}>{item.bountyAmount}</Text>}
      </TouchableOpacity>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <FlatList
      data={playerEntriesList}
      keyExtractor={(item, index) => item.userName + index}
      renderItem={renderItems}
      ListHeaderComponent={() => <ListHeader />}
      ListEmptyComponent={() => <Text style={styles.EmptyList}>No records available !</Text>}
      stickyHeaderIndices={[0]}
      initialNumToRender={8}
      style={styles.ListContainer}
      getItemLayout={getItemLayout}
      // Fix for scrollbar placement issue in Flatlist - https://github.com/facebook/react-native/issues/26610
      scrollIndicatorInsets={{ right: 1 }}
    />
  )
}
)
