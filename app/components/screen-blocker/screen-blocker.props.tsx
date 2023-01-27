import React from 'react'
import { ScreenBlocker } from './screen-blocker'

export type BlockerType = 'cash' | 'tourney' | 'sng'

export interface ScreenBlockerRef{
  show: (message:string) => void,
  hide: () => void,
  showButton: () => void,
  hideButton: () => void
}

export interface ScreenBlockerProps {
  message?: string
  defaultVisible?: boolean,
  buttonText?: string
  timeout?: number
  type?: BlockerType
  backgroundColor?: string
  onOpen?: () => void
  onClose?: () => void
  onTimeout?: () => void
  onButtonPress?: () => void
}

export type ScreenBlockerType = React.ElementRef<typeof ScreenBlocker>
