import React from 'react'
import { GestureResponderEvent } from 'react-native'

export interface ListItemProps {
  id: string,
  source: string,
  expireOn: string,
  tournamentDate: string,
  buyIn: string,
  ticketRewards: string
}

export interface ListComponentProps {
  item: ListItemProps,
  tournamentDate: string,
  buyIn: string
}
