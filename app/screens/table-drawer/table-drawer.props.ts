import { GestureResponderEvent } from 'react-native'
import { TableMain } from '@screens'
import React from 'react'

export interface TableDrawerProps {
  onTap?: (e: GestureResponderEvent) => void
  userAvatarId?: number
  userNickname?: string
  userLevel?: string
  userLevelImageId?: number
  showThemeSettings: () => void
  showTableSettings: () => void
  showTopUpModal: (tableId: string) => void
  navigation: any
}
