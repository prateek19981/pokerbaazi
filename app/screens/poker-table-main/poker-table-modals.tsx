import React, { memo } from 'react'

import { TableNavigator } from '../../navigation/table-navigator'
import { PokerModalSettings } from './../poker-modal-settings/poker-modal-settings'
import { PokerModalTheme } from './../poker-modal-theme/poker-modal-theme'
import { PokerModalGameTableStats } from './../poker-modal-game-table-stats/poker-modal-game-table-stats'
import { PokerGameTableChat } from '../poker-modal-chat/poker-table-chat'
import { PokerModalBuyIn } from './../poker-modal-buy-in/poker-modal-buy-in'
import { PokerModalTopup } from '../poker-modal-topup/poker-modal-topup'
import { PokerModalHandHistory } from '../poker-modal-hand-history/poker-modal-hand-history'
import { PokerModalPlayerDetails } from '../poker-modal-player-details/poker-modal-player-details'
import { PokerModalMiniTourney } from '../poker-modal-mini-tourney/poker-modal-mini-tourney'

export const PokerTableModals: React.FunctionComponent = memo(() => {
  console.log('modals rendered')
  return (
    <>
      <TableNavigator />{/* 135ms */}
      <PokerModalBuyIn />{/* 135ms + 30ms */}
      <PokerModalGameTableStats />{/* 135ms + 0ms */}
      <PokerModalSettings />{/* 135ms + 50ms */}
      <PokerModalTheme />{/* 135ms + 15ms */}
      <PokerModalTopup />{/* 135ms + 30ms */}
      <PokerGameTableChat/>{/* 135ms + 30ms */}
      <PokerModalHandHistory />{/* 135ms + 10ms */}
      <PokerModalPlayerDetails />{/* 135ms + 1965ms */}
      <PokerGameTableChat/>
      <PokerModalMiniTourney/>
    </>
  )
})
