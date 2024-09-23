import React from 'react'
import { observer } from 'mobx-react-lite'
import { GameStats } from '../game-stats/game-stats'

interface TournamentsProps {
  userId: number
}

export const Tournaments: React.FunctionComponent<TournamentsProps> = observer((props) => {
  const { userId } = props
  return (
    <GameStats userId={userId} gameType={'tournament'} ScreenId={'MyCareer.Tournament'} />
  )
})
