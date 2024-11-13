import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { GameMessage } from '@components'

import { styles } from './poker-modal-game-message.styles'
import { GameMessageInterface } from '../../../../services/connector-sfs/constants'
import { View } from 'react-native'

interface GameMessageDataInterface {
  messageId: number
  isVisible: boolean
  title: string
  message: string
  showLoader: boolean
  headerImageSource: any
  messageImageSource: any
  onTitlePress: FunctionType
}

export interface PokerModalGameMessageRef {
  show: (data: GameMessageInterface) => void
  hide: () => void
}
interface PokerModalGameMessageProps {
  ref: PokerModalGameMessageRef
}

const InitialMessageData: GameMessageDataInterface = {
  messageId: 0,
  title: '',
  message: '',
  showLoader: false,
  isVisible: false,
  headerImageSource: null,
  messageImageSource: null,
  onTitlePress: undefined
}

const PokerModalGameMessageComponent = memo(forwardRef((props: PokerModalGameMessageProps, ref: Ref<PokerModalGameMessageRef>) => {

  const [gameMessageData, setGameMessageData] = useState<GameMessageDataInterface>(InitialMessageData)
  const gameMessageDataRef = useRef<GameMessageDataInterface>(InitialMessageData)

  const show = useRef((data: GameMessageInterface) => {
    if (data) {
      const putData: GameMessageDataInterface = {
        isVisible: true,
        messageId: data.id,
        headerImageSource: null,
        title: data.headerLabel || '',
        messageImageSource: null,
        message: data.message || '',
        showLoader: data.showLoader,
        onTitlePress: undefined
      }

      gameMessageDataRef.current = putData
      setGameMessageData(putData)
    }
  }).current

  const hide = useRef(() => {
    gameMessageDataRef.current = InitialMessageData
    setGameMessageData(InitialMessageData)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!gameMessageData.isVisible) {
    return null
  }

  return (
    <View style={styles.Container}>
      <GameMessage
        showLoader={gameMessageData.showLoader}
        message={gameMessageData.message}
        title={gameMessageData.title}
        messageImageSource={gameMessageData.messageImageSource}
        headerImageSource={gameMessageData.headerImageSource}
        onTitlePress={gameMessageData.onTitlePress}
      />
    </View>
  )
}))

export const PokerModalGameMessage = memo(PokerModalGameMessageComponent)

PokerModalGameMessage.displayName = 'PokerModalGameMessage'
