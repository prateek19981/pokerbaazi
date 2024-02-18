import React, { memo } from 'react'
import { View } from 'react-native'

import { CustomFastText } from '@components'

import { styles } from './hand-text.style'

export interface HandTextProps {
  item?: any
}

export const HandText = memo((props: HandTextProps) => {
  const { item } = props

  if (item.isFold) {
    return <CustomFastText style={[styles.EventText, styles.FoldText]}>FOLD</CustomFastText>
  } else if (item.isMuck) {
    return <CustomFastText style={[styles.EventText, styles.MuckText]}>MUCK</CustomFastText>
  } else {
    return (
      <View style={styles.HandTextView}>
        {item.handRank?.map((hand, index) => (
          <CustomFastText key={`${hand.rank}-${index}`} style={[styles.WinTypeText, !hand.isWin && styles.LoseTypeText]}>
            {hand.rank}
            {index !== item.handRank.length - 1 && ', '}
          </CustomFastText>
        ))}
      </View>
    )
  }
})
