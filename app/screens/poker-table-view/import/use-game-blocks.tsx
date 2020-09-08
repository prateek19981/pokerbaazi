import React, { useMemo, useRef } from 'react'
import { BlockDealer } from '../blocks'

export const useGameBlocks = (ready, index) => {

  const animationDealerRef = useRef(null)

  const points = useRef(null)

  const renderGameBlocks = useMemo(() => {
    return (
      <>
        <BlockDealer points={points.current} ref={animationDealerRef}/>
      </>
    )
  }, [points])

  const initialize = (points) => {
    points.current = points
  }

  return {
    renderGameBlocks,
    initialize,
  }

}
