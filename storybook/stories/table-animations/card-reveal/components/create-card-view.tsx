import React, { memo } from 'react'

import { CardViewProps } from './card.props'

const sizes = (size?: number | {height: number, width: number}): {height: number, width: number} => {
  if (typeof size === 'object') {
    return size
  }

  const ratio = 61 / 41
  const width = Number(size || 41)
  const height = Number((size && Math.round(size * ratio)) || 61)
  return { height, width }
}

const parseName = ({ name, suit, rank }: CardViewProps) => (rank && suit && `${suit}-${rank}`) || name || 'back'

export const createCardView = (render: (props: {width: number, height: number, name: string }) => JSX.Element) => {
  return (props: CardViewProps) => {
    const { width, height } = sizes(props.size)

    const name: string = parseName(props)
    const front = render({ width, height, name })
    if (!props.back) {
      return front
    }
    const back = render({ width, height, name: 'back' })
    return back
  }
}
