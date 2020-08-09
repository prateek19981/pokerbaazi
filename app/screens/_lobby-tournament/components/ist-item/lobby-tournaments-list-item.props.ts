import React from 'react'
import { GestureResponderEvent } from 'react-native'

export interface LobbyTournamentsListItemProps {
  children?: React.ReactNode
  preset?: string
  featured?: boolean
  gameCardIcon?: string
  gameCardTitle?: string
  totalValue?: number
  totalPlayersCount?: number
  minBuyInValue?: number
  currentDate?: string
  currentTime?: string
  registrationAvailability?: string
  onViewTapped?: (e: GestureResponderEvent) => boolean
  showTicket?: boolean
}
