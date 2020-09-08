import React, { useRef } from 'react'
import { BlockDealer } from '../blocks'

export const useGameBlocks = (ready, index) => {

  const animationDealerRef = useRef(null)

  const pointsRef = useRef(null)

  const renderGameBlocks = () => {
    requestAnimationFrame(() => {
      animationDealerRef.current.show(0, 5)
    })

    return (
      <>
        <BlockDealer points={pointsRef.current} ref={animationDealerRef}/>
      </>
    )
  }

  const initialize = (points) => {
    pointsRef.current = points
  }

  return {
    renderGameBlocks,
    initialize,
  }

}
