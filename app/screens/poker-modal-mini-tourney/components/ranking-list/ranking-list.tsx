import React, { FunctionComponent as Component, memo } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './ranking-list.styles'
import { RankingListProps } from './ranking-list.props'
import { convertNumberToCommasKLC } from '@utils'

export const RankingList: Component<RankingListProps> = memo((props) => {
  const { isBounty, playerEntriesList } = props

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
    return (
      <TouchableOpacity style={styles.SubContainer} activeOpacity={1}>
        <Text style={styles.RankLabel}>{item.rank || '-'}</Text>
        <Text style={styles.UsernameLabel}>{item.userName || '-'}</Text>
        <Text style={[styles.WalletLabel, styles.PL15]}>{convertNumberToCommasKLC(item.walletAmount) || '-'}</Text>
        {isBounty && <Text style={[styles.BountyLabel, styles.PL10]}>{item.bountyAmount}</Text>}
      </TouchableOpacity>
    )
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
    />
  )
}
)
