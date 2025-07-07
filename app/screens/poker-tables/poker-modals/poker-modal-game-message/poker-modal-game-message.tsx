import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage, CustomImageSource, GameMessage } from '@components'

import { styles } from './poker-modal-game-message.styles'
import { GameMessageInterface } from '@baazi-games/connector-services'
import { View } from 'react-native'
import { TOURNEY_MESSAGES } from '@constants'
import { getImage } from '@assets'

interface GameMessageDataInterface {
  messageId: number
  isVisible: boolean
  title: string
  message: string
  showLoader: boolean
  headerImageSource: CustomImageSource | null | undefined
  messageImageSource?: CustomImageSource | null | undefined
}

export interface PokerModalGameMessageRef {
  show: (data: GameMessageInterface) => void
  hide: () => void
}

const InitialMessageData: GameMessageDataInterface = {
  messageId: 0,
  title: '',
  message: '',
  showLoader: false,
  isVisible: false,
  headerImageSource: null,
  messageImageSource: null
}

const PokerModalGameMessageComponent = forwardRef((_props, ref: ForwardedRef<PokerModalGameMessageRef>) => {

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
        showLoader: data.showLoader ?? false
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

  if (gameMessageData?.messageId === TOURNEY_MESSAGES.TABLE_CLOSED) {
    return (
      <View style={[styles.Container, styles.ClosedContainer]}>
        <CustomImage source={getImage('table_closed')} style={styles.TableClosedImage} resizeMode={'contain'} />
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <GameMessage
        showLoader={gameMessageData.showLoader}
        message={gameMessageData.message}
        title={gameMessageData.title}
        messageImageSource={gameMessageData.messageImageSource}
        headerImageSource={gameMessageData.headerImageSource}
      />
    </View>
  )
})

export const PokerModalGameMessage = memo(PokerModalGameMessageComponent)

PokerModalGameMessage.displayName = 'PokerModalGameMessage'
