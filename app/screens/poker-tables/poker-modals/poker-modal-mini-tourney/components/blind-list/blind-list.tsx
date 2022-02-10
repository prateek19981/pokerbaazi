import React, { FunctionComponent } from 'react'
import { Text, View } from 'react-native'
import { styles } from './blind-list.styles'
import { convertNumberToCommasKLC, FlatList } from '@utils'
import { PokerTableStakeDetails } from '../../../../poker-table-main/poker-table-main-state.props'
import { CustomTouchableOpacity } from '@components'

export interface GameTableBlindListProps {
  stakeDetails: PokerTableStakeDetails[],
  currentLevel: string
}

const ITEM_HEIGHT = 40

export const BlindList: FunctionComponent<GameTableBlindListProps> = (props) => {
  const { stakeDetails, currentLevel = '' } = props
  const currentLevels = currentLevel.split('/')
  const currentStakeIndex = stakeDetails.findIndex((item) =>
    (Number(currentLevels[0]) === item.smallBlind && Number(currentLevels[1]) === item.bigBlind)
  )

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
    let isHighlight
    if (currentLevels.length > 1) {
      isHighlight = (Number(currentLevels[0]) === item.smallBlind && Number(currentLevels[1]) === item.bigBlind)
    }

    return (
      <CustomTouchableOpacity activeOpacity={1} style={styles.SubContainer}>
        <Text style={[styles.LevelLabel, styles.TACenter, isHighlight && styles.HighlightText]}>{item.level}</Text>
        <Text style={[styles.SmallBlindLabel, isHighlight && styles.HighlightText]}>
          {convertNumberToCommasKLC(item.smallBlind, true, false, true)}
          / {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
        </Text>
        <Text style={[styles.AnteLabel, isHighlight && styles.HighlightText]}>{convertNumberToCommasKLC(item.ante, true, false, true)}</Text>
        <Text style={[styles.PeriodLabel, isHighlight && styles.HighlightText]}>{item.levelPeriod}</Text>
      </CustomTouchableOpacity>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <FlatList
      initialScrollIndex={currentStakeIndex > 0 ? currentStakeIndex : 0}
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
