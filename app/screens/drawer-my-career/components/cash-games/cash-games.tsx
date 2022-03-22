import React from 'react'
import { observer } from 'mobx-react-lite'
import { GameStats } from '../game-stats/game-stats'

interface CashGamesProps {
  userId: number
}

export const CashGames: React.FunctionComponent<CashGamesProps> = observer((props) => {
  const { userId } = props
  return (
    <GameStats showCashTopScores={true} userId={userId} gameType={'cash'} ScreenId={'MyCareer.CashGame'} />
  )
})
