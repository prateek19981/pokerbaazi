import React, { forwardRef, useCallback, useImperativeHandle, ForwardedRef, useState, memo } from 'react'
import { styles } from './game-button.styles'
import { PokerTableViewOFC } from 'app/models/poker-tables/poker-table-view-ofc'
import { CustomFastText, CustomLinearGradient, CustomTouchableOpacity } from '@components'
import { AudioPlayer, SoundType } from '@utils'
import { config } from '@config'
import { ErrorHandler } from '@services'
import { useStores } from '@models'
import { colors } from '@theme'

export interface GameButtonProps {
  table: PokerTableViewOFC
  onReady: (seatId: number) => void
  onReturned: (seatId: number) => void
  onConfirm: () => void
}

export enum PlayerButtonType {
  Ready = 'READY',
  Returned = 'RETURNED',
  Confirm = 'CONFIRM',
  None = 'NONE',
}

export interface GameButtonRef {
  getVisibility?: () => boolean
  setButtonType(status?: PlayerButtonType): void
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
  { value: PlayerButtonType.Confirm, title: 'Confirm' },
  { ...DEFAULT_BUTTON_TYPE },
]

const GRADIENT_START = { x: 0, y: 0 }
const GRADIENT_END = { x: 0, y: 1 }
const GRADIENT_COLORS = [colors.palette.yellowF5C, colors.palette.orangeC86]
const GRADIENT_LOCATIONS = [0, 1]

const GameButtonComponent = forwardRef((props: GameButtonProps, ref: ForwardedRef<GameButtonRef>) => {
  const { table, onReady, onReturned, onConfirm } = props
  const [buttonData, setButtonData] = useState<IBadge>(DEFAULT_BUTTON_TYPE)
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
      case PlayerButtonType.Confirm:
        play('ofcSend')
        return onConfirm()
      default:
        return null
    }
  }, [buttonData.value])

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
  }))

  if (!buttonData.title) return null

  return (
  <CustomTouchableOpacity style={styles.Container} onPress={onPress} hitSlop={styles.HitSlop}>
    <CustomLinearGradient colors={GRADIENT_COLORS} locations={GRADIENT_LOCATIONS} start={GRADIENT_START} end={GRADIENT_END} style={styles.ContainerGradient}>
      <CustomFastText style={styles.ButtonTitle}>{buttonData.title}</CustomFastText>
    </CustomLinearGradient>
  </CustomTouchableOpacity>
  )
})

export const GameButton = memo(GameButtonComponent)
