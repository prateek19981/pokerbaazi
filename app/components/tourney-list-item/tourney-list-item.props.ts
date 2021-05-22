import React from 'react'
import { GestureResponderEvent } from 'react-native'

export interface TourneyListItemProps {
  children?: React.ReactNode
  preset?: string
  featured?: boolean
  gameCardIcon?: number
  gameCardTitle?: string
  totalValue?: number
  totalPlayersCount?: number
  minBuyInValue?: number
  currentDate?: string
  currentTime?: string
  registrationAvailability?: string
  onViewTapped?: (e: GestureResponderEvent) => boolean
  onPress?: () => void
  showTicket?: boolean
  showNps?: boolean
}
