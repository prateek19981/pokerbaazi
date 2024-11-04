import { CustomFastText, CustomFlashList, CustomTouchableOpacity } from '@components'

import { convertNumberToCommasKLC } from '@utils'
import React, { FunctionComponent, JSX } from 'react'
import { View } from 'react-native'

import { PokerTableStakeDetails } from '../../../../poker-table-main/poker-table-main-state.props'
import { ITEM_HEIGHT, styles } from './blind-list.styles'

export interface GameTableBlindListProps {
  stakeDetails: PokerTableStakeDetails[]
  currentLevel: string
  rebuyEndLevel: number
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
  const { stakeDetails, currentLevel = '', rebuyEndLevel = 0 } = props

  const currentLevels = currentLevel.split('/')
  const currentStakeIndex = stakeDetails.findIndex(
    (item) => Number(currentLevels[0]) === item.smallBlind && Number(currentLevels[1]) === item.bigBlind
  )

  const renderItem = ({ item }: { item: PokerTableStakeDetails }): JSX.Element => {
    let isCurrentLevel: boolean = false
    const isRebuyLevel: boolean = rebuyEndLevel > 0 && Number(item.level) === rebuyEndLevel
    if (currentLevels.length > 1) {
      isCurrentLevel = Number(currentLevels[0]) === item.smallBlind && Number(currentLevels[1]) === item.bigBlind
    }

    return (
      <CustomTouchableOpacity activeOpacity={1} style={[styles.SubContainer, isRebuyLevel ? styles.SubContainerSpecial : {}]}>
        <View style={styles.SubInnerContainer}>
          {isCurrentLevel ? <View style={styles.TableItemCurrentArrow} /> : null}
          <CustomFastText style={[styles.LevelLabel, isCurrentLevel && styles.HighlightText]}>{item.level}</CustomFastText>
          <CustomFastText style={[styles.SmallBlindLabel, isCurrentLevel && styles.HighlightText]}>
            {convertNumberToCommasKLC(item.smallBlind, true, false, true)}/ {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
          </CustomFastText>
          <CustomFastText style={[styles.AnteLabel, isCurrentLevel && styles.HighlightText]}>
            {convertNumberToCommasKLC(item.ante, true, false, true)}
          </CustomFastText>
          <CustomFastText style={[styles.PeriodLabel, isCurrentLevel && styles.HighlightText]}>{item.levelPeriod}</CustomFastText>
        </View>
        {isRebuyLevel
          ? (
            <View style={styles.SubInnerContainerSpecial}>
              <CustomFastText style={styles.SubInnerContainerSpecialText}>{'Final level for re-buys'}</CustomFastText>
            </View>
          )
          : null
        }
      </CustomTouchableOpacity>
    )
  }

  return (
    <>
      <ListHeader />
      <CustomFlashList
        initialScrollIndex={currentStakeIndex > 2 ? currentStakeIndex - 1 : 0}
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
