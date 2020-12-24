import React from 'react'
import { GestureResponderEvent } from 'react-native'

export interface ListItemProps {
  id: string,
  ticketName: string,
  ticketExpiry: string,
  tournamentDate: string,
  ticketValue: string,
  ticketRewards: string,
  fTD: number
}

export interface ListComponentProps {
  item: ListItemProps
}
