import React, { useState } from 'react'
import { Text } from 'react-native'
import { useStores } from '@models'

import { PokerModalPlayerAction } from './../../poker-modal-player-action/poker-modal-player-action'
import { PokerModalPlayerRaiseAction } from './../../poker-modal-player-raise-action/poker-modal-player-raise-action'
import { PokerModalTourneyRebuy } from './../../poker-modal-tourney-rebuy/poker-modal-tourney-rebuy'
import { colors } from '@theme'

export const useGameModals = function(ready, index) {

  const store = useStores()

  const [isUserTurnVisible, setUserTurnVisible] = useState(false)
  const [isUserRaiseVisible, setUserRaiseVisible] = useState(false)
  const [isBuyInVisible, setBuyInVisible] = useState(false)

  const testBuyInModal = () => {
    store.PokerModals.setShowBuyIn({ isVisible: true, seatId: 7 })
  }

  const testUserTurnModal = () => {
    if (isUserTurnVisible || isUserRaiseVisible) {
      setUserTurnVisible(false)
      setUserRaiseVisible(false)
    } else {
      setUserTurnVisible(true)
    }
  }

  const renderModals = () => (
    <>

      <Text style={{ position: 'absolute', left: '50%', top: '50%', color: colors.palette.whiteFF }}>
        {ready ? 'Y' : 'N'}-
        {isUserTurnVisible ? 'Y' : 'N'}-
        {isUserRaiseVisible ? 'Y' : 'N'}-
        {isBuyInVisible ? 'Y' : 'N'}
      </Text>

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
