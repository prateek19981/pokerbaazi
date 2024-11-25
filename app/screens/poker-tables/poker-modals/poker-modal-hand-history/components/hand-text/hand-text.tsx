import { getFormattedPokerHandStrengthByString } from '@baazi-games/js-common-utils'
import React, { memo } from 'react'
import { View } from 'react-native'

import { CustomFastText } from '@components'
import { PokerTableHandHistoryPlayerDetails } from '../../../../poker-table-main/poker-table-main-state.props.ts'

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
    return <CustomFastText style={[styles.EventText, styles.FoldText]}>FOLD</CustomFastText>
  } else if (item.isMuck) {
    return <CustomFastText style={[styles.EventText, styles.MuckText]}>MUCK</CustomFastText>
  } else {
    if (item.handRank?.length) {
      return (
        <View style={styles.HandTextView}>
          {item.handRank.map((hand, index) => (
            <CustomFastText key={`${hand.rank}-${index}`} style={[styles.WinTypeText, !hand.isWin && styles.LoseTypeText]}>
              {getFormattedPokerHandStrengthByString(String(hand.rank)).handStrength}
              {item.handRank && index !== item.handRank.length - 1 && ', '}
            </CustomFastText>
          ))}
        </View>
      )
    }
  }
  return null
})
