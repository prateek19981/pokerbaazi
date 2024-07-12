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

export interface GameButtonRef {
  getConfirmButtonVisibility?: () => boolean
  setShowHideConfirmButton(status: boolean): void
  setShowHideJoinBackButton(status: boolean): void
  setShowHideReadyButton(status: boolean): void
  getJoinBackButtonVisibility(): boolean
  hideAllButtons(): void
}

const GameButtonComponent = forwardRef((props: GameButtonProps, ref: ForwardedRef<GameButtonRef>) => {
  const { table, onReady, onReturned, onConfirm } = props
  const [showConfirmButton, setShowConfirmButton] = useState(false)
  const [showReadyButton, setShowReadyButton] = useState(true)
  const [showJoinBackButton, setShowJoinBackButton] = useState(false)
  const store = useStores()

  const play = useCallback(
    async (sound: SoundType, force = false) => {
      try {
        if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
          await AudioPlayer.playSound(sound, force)
        }
      } catch (err) {
        ErrorHandler.log(`Cannot play sound: ${err}`)
      }
    },
    [table],
  )

  const onPressJoinBack = useCallback(() => {
    onReturned(table.connector.gameState.userSeatId)
  }, [])

  const onPressReadyButton = useCallback(() => {
    onReady(table.connector.gameState.userSeatId)
  }, [])

  const onPressConfirmButton = useCallback(() => {
    play('ofcSend')
    onConfirm()
  }, [])

  const getJoinBackButtonVisibility = useCallback(() => {
    return showJoinBackButton
  }, [showJoinBackButton])

  // Externally exposed methods
  useImperativeHandle(ref, () => ({
    getJoinBackButtonVisibility,
    getConfirmButtonVisibility: () => {
      return showConfirmButton
    },
    setShowHideConfirmButton: (status: boolean) => {
      if (status !== showConfirmButton) {
        setShowConfirmButton(status)
      }
    },
    setShowHideJoinBackButton: (status: boolean) => {
      if (status !== showJoinBackButton) {
        setShowJoinBackButton(status)
      }
    },
    setShowHideReadyButton: (status: boolean) => {
      if (status !== showReadyButton) {
        setShowReadyButton(status)
      }
    },
    hideAllButtons: () => {
      setShowConfirmButton(false)
      setShowJoinBackButton(false)
      setShowReadyButton(false)
    }
  }))

  return (
    <>
      {/* Join Back Button */}
      {showJoinBackButton ? <OFCActionButton title={translate('ofc.joinBack')} onPress={onPressJoinBack} /> : null}

      {/* Confirm Button */}
      {showConfirmButton ? <OFCActionButton title={translate('ofc.confirm')} onPress={onPressConfirmButton} /> : null}

      {/* Ready Button */}
      {showReadyButton ? <OFCActionButton title={translate('ofc.ready')} onPress={onPressReadyButton} showButtonOnLeft /> : null}
    </>
  )
})

export const GameButton = memo(GameButtonComponent)
