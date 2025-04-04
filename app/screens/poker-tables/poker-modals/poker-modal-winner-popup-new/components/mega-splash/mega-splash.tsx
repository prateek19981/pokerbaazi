import { addCommasToNumber } from '@services'
import React, { FC, memo } from 'react'
import { WinnerDataInterface } from '../../../poker-modal-winner-popup/poker-modal-winner-popup.types'
import { SubDetailContainer } from '../sub-detail-container/sub-detail-container'
import { PokerGameUtils } from '../../../../poker-table-main/utils'

export interface MegaSplashProps {
  winnerData: WinnerDataInterface
}

const MegaSplashComponent: FC<MegaSplashProps> = (props) => {
  const { winInfo } = props.winnerData || {}

  return (
    <SubDetailContainer
      mainText={PokerGameUtils.getFormattedGameBalance(Number(winInfo?.totalPotAmount || 0), 1, false)}
      subTexts={[
        {
          text: PokerGameUtils.getFormattedGameBalance(Number(winInfo?.potWithoutSplash || 0), 1, false),
          label: 'Pot Value'
        },
        {
          text: PokerGameUtils.getFormattedGameBalance(Number(winInfo?.splashPotAmount), 1, false),
          label: 'Splash Value'
        }
      ]}
    />
  )
}

export const MegaSplash = memo(MegaSplashComponent)
