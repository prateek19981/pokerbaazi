import React, { ForwardedRef, forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { UseGamePoints } from '../../import/use-game-points'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { Device } from '@utils'
import { styles } from './game-card-select-buttons.styles'
import { getImage, ImageType } from '@assets'

export type GameCardSelectButtonType = 'tick' | 'cross'

export interface GameCardSelectButtonsRef {
  show: (row: number, icon: GameCardSelectButtonType) => void
  hide: (row: number) => void
  reset: () => void
}

interface GameCardSelectButtonsProps {
  points: UseGamePoints
  onPress: (row: number, type: GameCardSelectButtonType) => void
}

const RIGHT_MARGIN = 45 * Device.tableScale

const ROWS = [0, 5, 11]

export const GameCardSelectButtons = forwardRef((props: GameCardSelectButtonsProps, ref: ForwardedRef<GameCardSelectButtonsRef>) => {
  const { points, onPress } = props
  const [buttonsConfig, setButtonsConfig] = useState(
    ROWS.map((key) => ({
      visible: false,
      icon: 'tick',
      translateY: points.pickedCardCells[0][key].y,
      translateX: points.pickedCardCells[0][4].x + RIGHT_MARGIN,
    })),
  )

  useImperativeHandle(ref, () => ({
    show: (row: number, icon: GameCardSelectButtonType) => {
      if (row <= 2 && row >= 0) {
        const config = [...buttonsConfig]
        config[row].visible = true
        config[row].icon = icon

        setButtonsConfig(config)
      }
    },
    hide: (row: number) => {
      const config = [...buttonsConfig]
      config[row].visible = false
      setButtonsConfig(config)
    },

    reset: () => {
      setButtonsConfig(buttonsConfig.map((e) => ({ ...e, visible: false })))
    },
  }))

  const button = useRef(({ visible, icon, translateY, translateX }: any, key: number) => {
    return (
      visible && (
        <CustomTouchableOpacity
          key={key}
          onPress={() => onPress?.(key, icon)}
          style={[styles.IconContainer, { transform: [{ translateY }, { translateX }] }]}
        >
          <CustomImage source={getImage(`image_ofc_button_${icon}` as ImageType)} style={styles.Icon} />
        </CustomTouchableOpacity>
      )
    )
  }).current

  return (
    <>
      {buttonsConfig.map(button)}
    </>
  )
})
