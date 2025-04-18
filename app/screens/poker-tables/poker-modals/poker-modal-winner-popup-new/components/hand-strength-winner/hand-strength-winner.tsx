import { GameVariants } from '@constants'
import { convertNumberToCommasKLC } from '@utils'
import React, { FunctionComponent, memo } from 'react'
import { WinnerDataInterface } from '../../../poker-modal-winner-popup/poker-modal-winner-popup.types'
import { SubDetailContainer } from '../sub-detail-container/sub-detail-container'

export interface HandStrengthWinnerProps {
  winnerData: WinnerDataInterface
}

const HandStrengthWinnerComponent: FunctionComponent<HandStrengthWinnerProps> = (props) => {
  const { winnerData } = props

  return (
    <SubDetailContainer
      mainText={winnerData.handStrength}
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

export const HandStrengthWinner = memo(HandStrengthWinnerComponent)
