import React from 'react'
import { ScreenBlockerLobby } from './screen-blocker-lobby'

export interface ScreenBlockerLobbyRef{
  setIsBlockerVisible: (value: boolean) => void
}

export interface ScreenBlockerLobbyProps {
}

export type ScreenBlockerLobbyType = React.ElementRef<typeof ScreenBlockerLobby>
