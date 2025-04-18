import { addCommasToNumber } from '@services'
import React, { FC, memo } from 'react'
import { WinnerDataInterface } from '../../../poker-modal-winner-popup/poker-modal-winner-popup.types'
import { SubDetailContainer } from '../sub-detail-container/sub-detail-container'

export interface MegaSplashProps {
  winnerData: WinnerDataInterface
}

const MegaSplashComponent: FC<MegaSplashProps> = (props) => {
  const { winInfo } = props.winnerData || {}

  return (
    <SubDetailContainer
      mainText={addCommasToNumber(Number(winInfo?.totalPotAmount || 0))}
      subTexts={[
        {
          text: addCommasToNumber(Number(winInfo?.potWithoutSplash || 0)),
          label: 'Pot Value'
        },
        {
          text: addCommasToNumber(Number(winInfo?.potWithoutSplash || 0)),
          label: 'Splash Value'
        }
      ]}
    />
  )
}

export const MegaSplash = memo(MegaSplashComponent)
