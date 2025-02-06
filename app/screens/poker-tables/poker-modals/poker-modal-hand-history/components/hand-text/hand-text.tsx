import { getFormattedPokerHandStrengthByString } from '@baazi-games/js-common-utils'
import React, { memo } from 'react'
import { View } from 'react-native'

import { CustomFastText } from '@components'
import { PokerTableHandHistoryPlayerDetails } from '../../../../poker-table-main/poker-table-main-state.props.ts'
import { getActionColorTheme, playerActionText } from '../hand-detail/hand-detail'

import { styles } from './hand-text.style'

export interface HandTextProps {
  item?: PokerTableHandHistoryPlayerDetails
}

export const HandText = memo((props: HandTextProps) => {
  const { item } = props

  if (!item) {
    return null
  }

  if (item.isFold) {
    const { backgroundColor, color } = getActionColorTheme('fold')
    return (
      <View style={[styles.FoldMuckContainer, { backgroundColor }]}>
        <CustomFastText style={[styles.EventText, { color }]}>{playerActionText('fold')}</CustomFastText>
      </View>
    )
  } else if (item.isMuck) {
    const { backgroundColor, color } = getActionColorTheme('muck')
    return (
      <View style={[styles.FoldMuckContainer, { backgroundColor }]}>
        <CustomFastText style={[styles.EventText, { color }]}>{playerActionText('muck')}</CustomFastText>
      </View>
    )
  } else if (item.handRank && item.handRank.length <= 2) {
    return (
      <View style={styles.HandTextView}>
        {item.handRank.map((hand, index) => (
          <CustomFastText key={`${hand.rank}-${index}`} style={[styles.WinTypeText, !hand.isWin && styles.LoseTypeText]}>
            {getFormattedPokerHandStrengthByString(String(hand.rank)).handStrength}
            {item.handRank && index !== item.handRank.length - 1 && ','}
          </CustomFastText>
        ))}
      </View>
    )
  } else if (item.handRank && item.handRank?.length > 2) {
    return (
      <View style={styles.HandTextViewMultiple}>
        {item.handRank.map((hand, index) =>
          <CustomFastText key={`${hand.rank}-${index}`} style={[styles.WinTypeText, !hand.isWin && styles.LoseTypeText]}>
            {getFormattedPokerHandStrengthByString(String(hand.rank)).handStrength}
          </CustomFastText>
        )}
      </View>
    )
  }
  return null
})
