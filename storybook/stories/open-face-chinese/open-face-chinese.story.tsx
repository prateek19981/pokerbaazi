import * as React from 'react'
import { Story } from '../../views'

import { GameCardDemo } from './prototypes/game-card-demo'
import { GameDealerDemo } from './prototypes/game-dealer-demo'
import { GamePlayerDemo } from './prototypes/game-player-demo'
import { DealFantasy } from './prototypes/deal-fantasy'
import { GamePoints } from './prototypes/game-points'
import { GameDesk } from './prototypes/game-desk'

export const OpenFaceChinese = () => {

  return (
    <Story>
      <GameDesk/>
      <GamePoints/>
      <GameCardDemo />
      <GameDealerDemo/>
      <GamePlayerDemo/>
      <DealFantasy />
    </Story>
  )
}
