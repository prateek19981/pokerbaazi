import React, { memo } from 'react'
import Map from './map'

import { createCardView } from './create-card-view'

const createImage = (
  { width, height, name }: {height: number, width: number, name: string}
): JSX.Element => {
  const Icon: any = Map[name]

  return (<Icon height={height} width={width} />)
}

export default createCardView(createImage)
