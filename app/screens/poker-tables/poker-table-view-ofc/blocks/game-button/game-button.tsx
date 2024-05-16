import React, { forwardRef, useCallback, useImperativeHandle, ForwardedRef, useState, memo } from 'react'
import { PokerTableViewOFC } from 'app/models/poker-tables/poker-table-view-ofc'
import { AudioPlayer, SoundType } from '@utils'
import { config } from '@config'
import { ErrorHandler } from '@services'
import { useStores } from '@models'
import { translate } from '@translate'
import OFCActionButton from './action-button/action-button'

export interface GameButtonProps {
  table: PokerTableViewOFC
  onReady: (seatId: number) => void
  onReturned: (seatId: number) => void
  onConfirm: () => void
}

export enum PlayerButtonType {
  Ready = 'READY',
  Returned = 'RETURNED',
  None = 'NONE',
}

export interface GameButtonRef {
  getVisibility?: () => boolean
  getConfirmButtonVisibility?: () => boolean
  setButtonType(status?: PlayerButtonType): void
  setShowHideConfirmButton(status: boolean): void
  getButtonType(): PlayerButtonType
}

interface IBadge {
  value: PlayerButtonType
  title: string
}

const DEFAULT_BUTTON_TYPE: IBadge = { value: PlayerButtonType.None, title: '' }

const badges: IBadge[] = [
  { value: PlayerButtonType.Ready, title: 'Ready' },
  { value: PlayerButtonType.Returned, title: 'Join Back' },
  { ...DEFAULT_BUTTON_TYPE },
]

const GameButtonComponent = forwardRef((props: GameButtonProps, ref: ForwardedRef<GameButtonRef>) => {
  const { table, onReady, onReturned, onConfirm } = props
  const [buttonData, setButtonData] = useState<IBadge>(DEFAULT_BUTTON_TYPE)
  const [showConfirmButton, setShowConfirmButton] = useState(false)
  const store = useStores()

  const play = useCallback(async (sound: SoundType, force = false) => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
        await AudioPlayer.playSound(sound, force)
      }
    } catch (err) {
      ErrorHandler.log(`Cannot play sound: ${err}`)
    }
  }, [table])

  const onPress = useCallback(() => {
    const userSeatId = table.connector.gameState.userSeatId
    switch (buttonData.value) {
      case PlayerButtonType.Ready:
        return onReady(userSeatId)
      case PlayerButtonType.Returned:
        return onReturned(userSeatId)
      default:
        return null
    }
  }, [buttonData.value])

  const onPressConfirmButton = useCallback(() => {
    play('ofcSend')
    onConfirm()
  }, [])

  const getButtonType = useCallback(() => {
    return buttonData.value
  }, [buttonData])

  // Externally exposed methods
  useImperativeHandle(ref, () => ({
    getVisibility: () => {
      return !!buttonData.title
    },
    getButtonType,
    setButtonType: (type = PlayerButtonType.None) => {
      if (type !== buttonData.value) {
        const badge = badges.find(val => val.value === type)
        setButtonData(badge)
      }
    },
    getConfirmButtonVisibility: () => {
      return showConfirmButton
    },
    setShowHideConfirmButton: (status: boolean) => {
      if (status !== showConfirmButton) {
        setShowConfirmButton(status)
      }
    }
  }))

  return (
    <>
    {/* Status badges */}
    {buttonData.title ? <OFCActionButton title={buttonData.title} onPress={onPress} /> : null }

    {/* Confirm Button */}
    {showConfirmButton ? <OFCActionButton title={translate('ofc.confirm')} onPress={onPressConfirmButton} /> : null }
  </>
  )
})

export const GameButton = memo(GameButtonComponent)
