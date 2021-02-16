import React, { FunctionComponent as Component } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'
import { styles } from './blind-list.styles'
import { convertNumberToCommasKLC } from '@utils'
import { PokerTableStakeDetails } from '../../../poker-table-main/poker-table-main-state.props'

export interface GameTableBlindListProps {
  stakeDetails: PokerTableStakeDetails[]
}

const ITEM_HEIGHT = 40

export const BlindList: Component<GameTableBlindListProps> = (props) => {
  const { stakeDetails } = props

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

  const renderItems = ({ item }: {item: PokerTableStakeDetails}) => {
    return (
      <TouchableOpacity activeOpacity={1} style={styles.SubContainer}>
        <Text style={[styles.LevelLabel, styles.TACenter]}>{item.level}</Text>
        <Text style={styles.SmallBlindLabel}>
          {convertNumberToCommasKLC(item.smallBlind, true, false, true)}
          / {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
        </Text>
        <Text style={styles.AnteLabel}>{convertNumberToCommasKLC(item.ante, true, false, true)}</Text>
        <Text style={styles.PeriodLabel}>{item.levelPeriod}</Text>
      </TouchableOpacity>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <FlatList
      data={stakeDetails}
      renderItem={renderItems}
      ListHeaderComponent={() => <ListHeader/>}
      keyExtractor={item => item.level.toString()}
      ListEmptyComponent={() => <Text style={styles.EmptyList}>No records available !</Text>}
      stickyHeaderIndices={[0]}
      initialNumToRender={8}
      style={styles.ListContainer}
      getItemLayout={getItemLayout}
    />
  )
}
