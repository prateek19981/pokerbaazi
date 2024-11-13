import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useState } from 'react'
import Clipboard from '@react-native-clipboard/clipboard'

import { CustomFastText, CustomTouchableOpacity } from '@components'
import { PokerTableType, useStores } from '@models'
import { SNACKBAR_STATUS, ToasterPriority } from '@constants'

import { SnackbarData } from '../../../../models/toaster'

import { styles } from './poker-modal-game-info.style'

export interface PokerModalGameInfoRef {
  updateHandId: (handId: string) => void
  setServerName: (servername: string) => void
}

export interface PokerModalGameInfoProps {
  ref?: Ref<PokerModalGameInfoRef>
  table: PokerTableType
}

const TOASTER_DATA: SnackbarData = {
  status: SNACKBAR_STATUS.SUCCESS,
  error: 'Hand ID Copied'
}

const TOASTER_OPTIONS: SnackbarOptions = {
  translate: false,
  priority: ToasterPriority.HIGH
}

export const PokerModalGameInfo: React.FunctionComponent<PokerModalGameInfoProps> = memo(forwardRef((props, ref) => {
  const { table } = props
  const store = useStores()

  const [server, setServer] = useState('')
  const [handId, setHandId] = useState('')
  const [serverLatency, setServerLatency] = useState(0)

  const updateHandId = useCallback((handId: string) => {
    setHandId(handId)
  }, [handId])

  const updateServerLatency = useCallback((serverLatency: number) => {
    setServerLatency(Math.ceil(serverLatency))
  }, [serverLatency])

  const setServerName = useCallback((serverName: string) => {
    setServer(String(serverName))
  }, [server])

  useImperativeHandle(ref, () => ({ updateHandId, setServerName, updateServerLatency }))

  const onGameInfoPress = useCallback(() => {
    Clipboard.setString(handId)
    store.ToasterStore.showSnackbar(TOASTER_DATA, TOASTER_OPTIONS)
  }, [handId])

  if (!handId && !server) {
    return null
  }

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={onGameInfoPress}>
      <CustomFastText style={[styles.GameInfoText, styles.HandIdText]}>{handId}</CustomFastText>
      {(table?.newGameEngine && server) ? <CustomFastText style={styles.GameInfoText}>{` ${server}`}</CustomFastText> : null}
      {serverLatency ? <CustomFastText style={[styles.GameInfoText, styles.GameLatencyInfo]}>{` ${serverLatency}ms`}</CustomFastText> : null}
    </CustomTouchableOpacity>
  )
}), () => true)

PokerModalGameInfo.displayName = 'PokerModalGameInfo'
