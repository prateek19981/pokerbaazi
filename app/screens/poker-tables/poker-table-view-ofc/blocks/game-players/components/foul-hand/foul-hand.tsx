import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { CustomImage } from '@components'
import { styles } from './foul-hand.styles'
import { GamePoint } from '../../../common/common'
import { SoundType } from '@utils'
import { getImage } from '@assets'

export interface FoulHandRef {
  setIsFoul: (isFoul: boolean) => void
  setFoulPoint: (foulPoint: GamePoint) => void
}

export interface FoulHandProps {
  ref: Ref<FoulHandRef>
  foulPoint: GamePoint
  play: (sound: SoundType, force?: boolean) => Promise<void>
}

const FoulHandComponent = forwardRef((props: FoulHandProps, ref: Ref<FoulHandRef>) => {

  const { play, foulPoint: initialFoulPoint } = props

  const [isFoulVisible, setIsFoulVisible] = useState<boolean>(false)
  const isFoulVisibleRef = useRef<boolean>(false)
  const [foulPoint, setFoulPoint] = useState<GamePoint>(initialFoulPoint)

  const foulStyle = useMemo(() => {
    let foulSizeStyle = styles.Foul
    if (foulPoint.y > 0) foulSizeStyle = { ...styles.Foul, ...styles.FoulBottom }
    const rotateY = `${foulPoint.x > 0 && foulPoint.y < 0 ? 180 : 0}deg`
    return {
      transform: [
        { translateX: foulPoint.x },
        { translateY: foulPoint.y },
        { rotateY }
      ],
      ...foulSizeStyle,
    }
  }, [foulPoint])

  const setIsFoul = useRef((isFoul: boolean) => {
    if (isFoulVisibleRef.current !== isFoul) {
      if (isFoul) {
        play('ofcFoulHand')
      }
      setIsFoulVisible(isFoul)
      isFoulVisibleRef.current = isFoul
    }
  }).current

  useImperativeHandle(ref, () => ({ setIsFoul, setFoulPoint }))

  if (!isFoulVisible) {
    return null
  }

  return (
    <CustomImage source={getImage('ofc_foul_hand')} contentFit={'contain'} style={foulStyle} pointerEvents={'none'} />
  )
})

export const FoulHand = memo(FoulHandComponent)
