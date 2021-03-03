import React, { Ref } from 'react'
import { GestureResponderEvent } from 'react-native'

export interface MainCardProps {
  ref?: Ref<{ enable: any, disable: any }>
  children?: React.ReactNode
  preset: string
  totalPlayersStats?: { count: number, label: string }
  onSeatTapped?: (e: GestureResponderEvent) => void
  onViewTapped?: (cardId: string) => void
  showEyeButton?: boolean
  showImage?: boolean
  showStats?: boolean
  actionMethod?: (e: GestureResponderEvent) => void
  toolTip?: boolean
}
