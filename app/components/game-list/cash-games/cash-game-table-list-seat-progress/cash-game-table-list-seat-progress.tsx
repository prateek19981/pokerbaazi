import { CircularProgress } from '@components'
import { colors as defaultColors } from '@theme'
import React, { FC, memo } from 'react'
import { View } from 'react-native'

import { getProgressColor, SEATS_PROGRESS_SIZE, SEATS_PROGRESS_WIDTH, styles } from './cash-game-table-list-seat-progress.styles'

interface ISeatsProgressComponentProps {
  currentPlayersCount: number
  maxPlayersCount: number
}

const SeatsProgressComponent: FC<ISeatsProgressComponentProps> = (props) => {
  const { currentPlayersCount = 0, maxPlayersCount = 2 } = props
  const progress: number = Math.round((currentPlayersCount / maxPlayersCount) * 100)
  const progressColor = getProgressColor(currentPlayersCount, maxPlayersCount)
  return (
    <View style={styles.SeatsProgressContainer}>
      <CircularProgress
        size={SEATS_PROGRESS_SIZE / 2}
        width={SEATS_PROGRESS_WIDTH}
        fill={progress}
        tintColor={progressColor}
        backgroundColor={defaultColors.palette.greyC8}
      />
    </View>
  )
}

export const CashGameTableListSeatsProgress = memo(SeatsProgressComponent)
