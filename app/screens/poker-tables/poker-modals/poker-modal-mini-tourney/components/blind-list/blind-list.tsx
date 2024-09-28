import { CustomFastText, CustomFlashList, CustomTouchableOpacity } from '@components'

import { convertNumberToCommasKLC } from '@utils'
import React, { FunctionComponent, JSX } from 'react'
import { View } from 'react-native'

import { PokerTableStakeDetails } from '../../../../poker-table-main/poker-table-main-state.props'
import { ITEM_HEIGHT, styles } from './blind-list.styles'

export interface GameTableBlindListProps {
  stakeDetails: PokerTableStakeDetails[]
  currentLevel: string
}

const ListHeader = (): JSX.Element => (
  <View style={styles.ListHeader}>
    <CustomFastText style={[styles.LevelHeader, styles.HeaderText]}>Level</CustomFastText>
    <CustomFastText style={[styles.BlindsHeader, styles.HeaderText]}>Blinds</CustomFastText>
    <CustomFastText style={[styles.AnteHeader, styles.HeaderText]}>Ante</CustomFastText>
    <CustomFastText style={[styles.MinsHeader, styles.HeaderText]}>Mins</CustomFastText>
  </View>
)

export const BlindList: FunctionComponent<GameTableBlindListProps> = (props) => {
  const { stakeDetails, currentLevel = '' } = props

  const currentLevels = currentLevel.split('/')
  const currentStakeIndex = stakeDetails.findIndex(
    (item) => Number(currentLevels[0]) === item.smallBlind && Number(currentLevels[1]) === item.bigBlind
  )

  const renderItem = ({ item }: { item: PokerTableStakeDetails }): JSX.Element => {
    let isHighlight: boolean = false
    if (currentLevels.length > 1) {
      isHighlight = Number(currentLevels[0]) === item.smallBlind && Number(currentLevels[1]) === item.bigBlind
    }

    return (
      <CustomTouchableOpacity activeOpacity={1} style={styles.SubContainer}>
        <CustomFastText style={[styles.LevelLabel, styles.TACenter, isHighlight && styles.HighlightText]}>{item.level}</CustomFastText>
        <CustomFastText style={[styles.SmallBlindLabel, isHighlight && styles.HighlightText]}>
          {convertNumberToCommasKLC(item.smallBlind, true, false, true)}/ {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
        </CustomFastText>
        <CustomFastText style={[styles.AnteLabel, isHighlight && styles.HighlightText]}>
          {convertNumberToCommasKLC(item.ante, true, false, true)}
        </CustomFastText>
        <CustomFastText style={[styles.PeriodLabel, isHighlight && styles.HighlightText]}>{item.levelPeriod}</CustomFastText>
      </CustomTouchableOpacity>
    )
  }

  return (
    <>
      <ListHeader />
      <CustomFlashList
        initialScrollIndex={currentStakeIndex > 0 ? currentStakeIndex : 0}
        data={stakeDetails}
        renderItem={renderItem}
        estimatedItemSize={ITEM_HEIGHT}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => String(item.level)}
        ListEmptyComponent={() => <CustomFastText style={styles.EmptyList}>No blind structure available</CustomFastText>}
        containerStyle={styles.ListContainer}
        contentContainerStyle={styles.FlashListContentContainer}
      />
    </>
  )
}
