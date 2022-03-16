import React from 'react'
import { observer } from 'mobx-react-lite'
import { GameStats } from '../game-stats/game-stats'

export const CashGames = observer(() => {
  return (
    <GameStats gameType={'cash'} ScreenId={'MyCareer.CashGame'} />
  )
})
