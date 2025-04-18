import { CustomFastText } from '@components'
import { GameVariants } from '@constants'
import { convertNumberToCommasKLC } from '@utils'
import React, { FC, JSX, memo } from 'react'
import { WinnerDataInterface } from '../../../poker-modal-winner-popup/poker-modal-winner-popup.types'
import { SubDetailContainer } from '../sub-detail-container/sub-detail-container'
import { styles } from './pot-winner.styles'

export interface PotWinnerProps {
  winnerData: WinnerDataInterface
}

const PotWinnerComponent: FC<PotWinnerProps> = (props) => {
  const { winnerData } = props

  const CustomInnerComponent = (): JSX.Element => (
    <CustomFastText style={styles.TotalPotText}>
      {winnerData.minWinInBBByGameId}
      <CustomFastText style={[styles.TotalPotText, styles.TotalPotTextBB]}>{'BB+'}</CustomFastText>
      {' Pot'}
    </CustomFastText>
  )

  return (
    <SubDetailContainer
      CustomInnerComponent={<CustomInnerComponent />}
      subTexts={[
        {
          text: String(GameVariants[winnerData.gameId]).toUpperCase(),
          label: 'Game Type'
        },
        {
          text: `${convertNumberToCommasKLC(Number(winnerData.smallBlind || 1), true, false, false, false)}/${convertNumberToCommasKLC(Number(winnerData.bigBlind || 1), true, false, false, false)}`,
          label: 'Blinds'
        },
        {
          text: `${convertNumberToCommasKLC(Number(winnerData.potAmount || 0), true, false, true, false)}`,
          label: 'Pot'
        }
      ]}
    />
  )
}

export const PotWinner = memo(PotWinnerComponent)
