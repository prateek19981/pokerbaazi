import React, { memo } from 'react'
import { View } from 'react-native'
import { parseString } from '@utils'
import { CustomText } from '@components'

import { styles } from '../chat-item/chat-item.style'
import { TimestampProps } from './timestamp.props'
import { DATE_FORMAT, getFormattedDate } from '@baazi-games/js-common-utils'

const TimestampComponent = memo((props: TimestampProps) => {
  const { timestamp } = props

  if (!timestamp) {
    return null
  }
  return (
    <View style={styles.TimestampContainer}>
      <CustomText style={styles.TimeStamp}>{parseString(getFormattedDate(timestamp, DATE_FORMAT.h_mm_A))}</CustomText>
    </View>
  )
})

export const Timestamp = memo(TimestampComponent)
