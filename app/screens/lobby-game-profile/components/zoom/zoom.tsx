import React from 'react'
import { observer } from 'mobx-react-lite'
import { GameStats } from '../game-stats/game-stats'

interface ZoomProps {
  userId: number
}

export const Zoom: React.FunctionComponent<ZoomProps> = observer((props) => {
  const { userId } = props
  return (
    <GameStats userId={userId} gameType={'zoom'} ScreenId={'MyCareer.Zoom'} />
  )
})
