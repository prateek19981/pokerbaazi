import React, { FunctionComponent as Component } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './ranking-list.styles'
import { RankingListProps } from './ranking-list.props'
import { observer, useObserver } from 'mobx-react-lite'
import { useStores } from '@models'

export const RankingList: Component<RankingListProps> = props => {
  const { bounty } = props
  const store = useStores()
  const playerEntriesList = store.TourneyStore.MainTourneyDetails.playerEntriesList

  const ListHeader = () => {
    return (
      <View style={styles.ListHeader}>
        <View style={styles.RankHeader}>
          <Text style={styles.HeaderText}>Rank</Text>
        </View>
        <View style={styles.NameHeader}>
          <Text style={styles.HeaderText}>Name</Text>
        </View>
        <View style={styles.ChipHeader}>
          <Text style={styles.HeaderText}>Chip-stack</Text>
        </View>
        {bounty && (
          <View style={styles.BountyHeader}>
            <Text style={styles.HeaderText}>Bounty</Text>
          </View>
        )}
      </View>
    )
  }

  const renderItems = ({ item }) => {
    return (
      <TouchableOpacity activeOpacity={1} style={styles.SubContainer}>
        <Text style={[styles.RankLabel, styles.TACenter]}>{item.rank || '-'}</Text>
        <Text style={styles.UsernameLabel}>{item.userName || '-'}</Text>
        <Text style={[styles.WalletLabel, styles.PL15]}>{item.walletAmount || '-'}</Text>
        {bounty && <Text style={[styles.RankLabel, styles.PL15]}>{item.bountyAmount}</Text>}
      </TouchableOpacity>
    )
  }

  return useObserver(() => {
    return (
      <FlatList
        data={playerEntriesList}
        keyExtractor={item => item.userName}
        renderItem={renderItems}
        ListHeaderComponent={() => <ListHeader />}
        ListEmptyComponent={() => <Text style={styles.EmptyList}>No records available !</Text>}
        initialNumToRender={8}
        extraData={playerEntriesList.length}
        style={styles.ListContainer}
      />
    )
  })
}
