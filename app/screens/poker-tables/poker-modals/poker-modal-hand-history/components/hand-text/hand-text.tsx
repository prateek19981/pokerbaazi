import React, { memo } from 'react'
import { View } from 'react-native'

import { CustomText } from '@components'

import { styles } from './hand-text.style'

export interface HandTextProps {
  item?: any
}

export const HandText = memo((props: HandTextProps) => {
  const { item } = props

  if (item.isFold) {
    return <CustomText style={[styles.EventText, styles.FoldText]}>FOLD</CustomText>
  } else if (item.isMuck) {
    return <CustomText style={[styles.EventText, styles.MuckText]}>MUCK</CustomText>
  } else {
    return (
      <View style={styles.HandTextView}>
        {item.handRank?.map((hand, index) => (
          <CustomText key={`${hand.rank}-${index}`} style={[styles.WinTypeText, !hand.isWin && styles.LoseTypeText]}>
            {hand.rank}
            {index !== item.handRank.length - 1 && ','}
          </CustomText>
        ))}
      </View>
    )
  }
})
