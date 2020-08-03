import React, { Ref } from 'react'
import { GestureResponderEvent } from 'react-native'

export interface LobbyMainCarouselCardProps {
  ref?: Ref<{ enable: any, disable: any }>
  children?: React.ReactNode
  preset: string
  totalPlayersCount?: number
  onSeatTapped?: (e: GestureResponderEvent) => void
  onViewTapped?: () => void
  showEyeButton?: boolean
  showImage?: boolean
  showStats?: boolean
  actionMethod?: (e: GestureResponderEvent) => void
  toolTip?: boolean
  itemHeight: number
}
