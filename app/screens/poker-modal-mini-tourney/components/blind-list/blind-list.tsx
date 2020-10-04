import React, { FunctionComponent as Component } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './blind-list.styles'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'
import { useObserver } from 'mobx-react-lite'

export interface GameTableBlindListProps {
}

export const BlindList: Component<GameTableBlindListProps> = () => {
  const store = useStores()
  const stakeDetails = store.HomeTourneysDetails.stakeDetails

  const ListHeader = () => {
    return (
      <View style={styles.ListHeader}>
        <Text style={[styles.LevelHeader, styles.HeaderText]}>Level</Text>
        <Text style={[styles.BlindsHeader, styles.HeaderText]}>Blinds</Text>
        <Text style={[styles.AnteHeader, styles.HeaderText]}>Ante</Text>
        <Text style={[styles.MinsHeader, styles.HeaderText]}>Mins</Text>
      </View>
    )
  }

  const renderItems = ({ item }) => {
    return (
      <TouchableOpacity activeOpacity={1} style={styles.SubContainer}>
        <Text style={[styles.LevelLabel, styles.TACenter]}>{item.level}</Text>
        <Text style={styles.SmallBlindLabel}>
          {convertNumberToCommasKLC(item.smallBlind, true, false, true)} / {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
        </Text>
        <Text style={styles.AnteLabel}>{convertNumberToCommasKLC(item.ante, true, false, true)}</Text>
        <Text style={styles.PeriodLabel}>{item.levelPeriod}</Text>
      </TouchableOpacity>
    )
  }

  return useObserver(() => (
    <FlatList
      data={stakeDetails}
      renderItem={renderItems}
      ListHeaderComponent={() => <ListHeader/>}
      keyExtractor={item => item.level.toString()}
      ListEmptyComponent={() => <Text style={styles.EmptyList}>No records available !</Text>}
      initialNumToRender={8}
      extraData={stakeDetails.length}
      style={styles.ListContainer}
    />
  ))
}
