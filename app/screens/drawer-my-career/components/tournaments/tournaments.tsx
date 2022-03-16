import React from 'react'
import { observer } from 'mobx-react-lite'
import { GameStats } from '../game-stats/game-stats'

export const Tournaments = observer(() => {
  return (
    <GameStats gameType={'tournament'} ScreenId={'MyCareer.Tournament'} />
  )
})
