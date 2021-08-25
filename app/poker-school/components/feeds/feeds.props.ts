import { Ref } from 'react'
import { KeyboardTypeOptions, ReturnKeyTypeOptions } from 'react-native'
import { Input } from '@components'

export interface FeedsProps {
  action?: () => void,
  thumbnailSource?: any,
  broadcastDate?: string,
  broadcastTime?: string,
  title?: string,
  tag?: string,
  status?: string,
  time?: string,
  isDisable?: boolean
}
