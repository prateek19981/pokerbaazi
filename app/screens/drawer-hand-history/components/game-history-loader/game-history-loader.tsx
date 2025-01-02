import React from 'react'
import { CustomShimmerPlaceholder, CustomView, ShimmerType } from '@components'
import { styles } from './game-history-loader.styles'

export enum GAME_HISTORY_LOADER_VARIANT {
  GAME_HISTORY = 'GAME_HISTORY',
  HAND_HISTORY_SESSION = 'HAND_HISTORY_SESSION',
  HAND_INFO = 'HAND_INFO',
  SAVINGS_INFO = 'SAVINGS_INFO',
}

interface GameHistoryLoaderProps {
  variant?: GAME_HISTORY_LOADER_VARIANT
}

export const GameHistoryLoader = (props: GameHistoryLoaderProps) => {
  const { variant = GAME_HISTORY_LOADER_VARIANT.GAME_HISTORY } = props

  let shimmerContainerCount = 0
  let shimmerStyle = {}
  switch (variant) {
    case GAME_HISTORY_LOADER_VARIANT.GAME_HISTORY:
      shimmerContainerCount = 7
      shimmerStyle = styles.GameHistoryShimmer
      break
    case GAME_HISTORY_LOADER_VARIANT.HAND_HISTORY_SESSION:
      shimmerContainerCount = 4
      shimmerStyle = { ...styles.GameHistoryShimmer, ...styles.HandHistorySessionShimmer }
      break
    case GAME_HISTORY_LOADER_VARIANT.HAND_INFO:
      shimmerContainerCount = 4
      shimmerStyle = { ...styles.GameHistoryShimmer, ...styles.HandInfoShimmer }
      break
    case GAME_HISTORY_LOADER_VARIANT.SAVINGS_INFO:
      shimmerContainerCount = 3,
      shimmerStyle = { ...styles.GameHistoryShimmer, ...styles.SavingsInfoShimmer }
      break
    default:
      shimmerContainerCount = 0
      shimmerStyle = {}
  }

  return (
    <CustomView style={styles.LoaderContainer}>
      <CustomShimmerPlaceholder style={shimmerStyle} shimmerType={ShimmerType.SHIMMER} count={shimmerContainerCount} />
    </CustomView>
  )
}
