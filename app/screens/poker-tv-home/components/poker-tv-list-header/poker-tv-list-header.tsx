import React, { memo } from 'react'
import { CustomPlotlineWidget } from '@components'
interface PokerTvListHeaderProps {
  testID1: string
  testID2: string
}

export const PokerTvListHeader = memo((props: PokerTvListHeaderProps) => {
  const { testID1, testID2 } = props
  return (
    <>
      <CustomPlotlineWidget testID={testID1} />
      <CustomPlotlineWidget testID={testID2} />
    </>
  )
})
