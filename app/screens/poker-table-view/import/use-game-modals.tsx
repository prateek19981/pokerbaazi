import React, { useState } from 'react'
import { useStores } from '@models'

import { PokerModalPlayerAction } from './../../poker-modal-player-action/poker-modal-player-action'
import { PokerModalPlayerRaiseAction } from './../../poker-modal-player-raise-action/poker-modal-player-raise-action'
import { PokerModalTourneyRebuy } from './../../poker-modal-tourney-rebuy/poker-modal-tourney-rebuy'

export const useGameModals = (ready, index) => {

  const store = useStores()

  const [isUserTurnVisible, setUserTurnVisible] = useState<boolean>(false)
  const [isBuyInVisible, setBuyInVisible] = useState<boolean>(false)
  const [isUserRaiseVisible, setUserRaiseVisible] = useState<boolean>(false)

  const testBuyInModal = () => store.PokerModals.setShowBuyIn({ isVisible: true, seatId: 7 })
  const testUserTurnModal = () => setUserTurnVisible(!isUserTurnVisible)

  const renderModals = () => (
    <>
      <PokerModalPlayerAction
        tableIndex={index}
        visible={isUserTurnVisible}
        callAmount={250}
        check={false}
        fold={true}
        raised={true}
        duration={0}
        onRaisePress={() => {
          setUserTurnVisible(false)
          setUserRaiseVisible(true)
        }}
        onCloseModal={() => setUserTurnVisible(false)}
      />

      <PokerModalPlayerRaiseAction
        tableIndex={index}
        visible={isUserRaiseVisible}
        maxValue={200}
        minValue={20}
        duration={0}
        onCloseModal={() => {
          setUserRaiseVisible(false)
          setUserTurnVisible(true)
        }}
        onRaisePress={() => {
          setUserRaiseVisible(false)
          setUserTurnVisible(false)
        }}
      />

      <PokerModalTourneyRebuy/>
    </>
  )

  return {
    testBuyInModal,
    testUserTurnModal,
    renderModals,
  }

}
