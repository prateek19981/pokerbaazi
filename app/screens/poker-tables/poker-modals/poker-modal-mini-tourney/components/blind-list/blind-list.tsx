import React, { FunctionComponent, useRef } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, FlatList } from '@utils'
import { CustomText, CustomTouchableOpacity } from '@components'

import { PokerTableStakeDetails } from '../../../../poker-table-main/poker-table-main-state.props'
import { styles } from './blind-list.styles'

export interface GameTableBlindListProps {
  stakeDetails: PokerTableStakeDetails[],
  currentLevel: string
}

const ListHeader = () => (
  <View style={styles.ListHeader}>
    <CustomText style={[styles.LevelHeader, styles.HeaderText]}>Level</CustomText>
    <CustomText style={[styles.BlindsHeader, styles.HeaderText]}>Blinds</CustomText>
    <CustomText style={[styles.AnteHeader, styles.HeaderText]}>Ante</CustomText>
    <CustomText style={[styles.MinsHeader, styles.HeaderText]}>Mins</CustomText>
  </View>
)

export const BlindList: FunctionComponent<GameTableBlindListProps> = (props) => {
  const { stakeDetails, currentLevel = '' } = props
  const flatListRef = useRef(null)

  const currentLevels = currentLevel.split('/')
  const currentStakeIndex = stakeDetails.findIndex((item) =>
    (Number(currentLevels[0]) === item.smallBlind && Number(currentLevels[1]) === item.bigBlind)
  )

  const onScrollToIndexFailed = (error: { averageItemLength: number; index: number }) => {
    flatListRef.current?.scrollToOffset({ offset: error.averageItemLength * error.index, animated: true })
    setTimeout(() => {
      if (stakeDetails.length && flatListRef.current) {
        flatListRef.current.scrollToIndex({ index: error.index, animated: true })
      }
    }, 100)
  }

  const renderItem = ({ item }: {item: PokerTableStakeDetails}) => {
    let isHighlight: boolean
    if (currentLevels.length > 1) {
      isHighlight = (Number(currentLevels[0]) === item.smallBlind && Number(currentLevels[1]) === item.bigBlind)
    }

    return (
      <CustomTouchableOpacity activeOpacity={1} style={styles.SubContainer}>
        <CustomText style={[styles.LevelLabel, styles.TACenter, isHighlight && styles.HighlightText]}>{item.level}</CustomText>
        <CustomText style={[styles.SmallBlindLabel, isHighlight && styles.HighlightText]}>
          {convertNumberToCommasKLC(item.smallBlind, true, false, true)}
          / {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
        </CustomText>
        <CustomText style={[styles.AnteLabel, isHighlight && styles.HighlightText]}>{convertNumberToCommasKLC(item.ante, true, false, true)}</CustomText>
        <CustomText style={[styles.PeriodLabel, isHighlight && styles.HighlightText]}>{item.levelPeriod}</CustomText>
      </CustomTouchableOpacity>
    )
  }

  return (
    <>
      <ListHeader/>
      <FlatList
        ref={flatListRef}
        initialScrollIndex={currentStakeIndex > 0 ? currentStakeIndex : 0}
        data={stakeDetails}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        onScrollToIndexFailed={onScrollToIndexFailed}
        keyExtractor={item => String(item.level)}
        ListEmptyComponent={() => <CustomText style={styles.EmptyList}>No blind structure available</CustomText>}
        style={styles.ListContainer}
      />
    </>
  )
}
