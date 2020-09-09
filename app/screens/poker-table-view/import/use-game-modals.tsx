import React, { useCallback, useState } from 'react'
import { useStores } from '@models'

import { PokerModalPlayerAction } from './../../poker-modal-player-action/poker-modal-player-action'
import { PokerModalPlayerRaiseAction } from './../../poker-modal-player-raise-action/poker-modal-player-raise-action'
import { PokerModalTourneyRebuy } from './../../poker-modal-tourney-rebuy/poker-modal-tourney-rebuy'
import { View } from 'react-native'
import { Storage } from '@utils'

const ASYNC_STORAGE_MODAL_SETTINGS = 'ASYNC_STORAGE_MODAL_SETTINGS'

export const useGameModals = function(ready, index) {

  const store = useStores()

  const [isUserTurnVisible, setUserTurnVisible] = useState(false)
  const [isUserRaiseVisible, setUserRaiseVisible] = useState(false)
  const [isBuyInVisible, setBuyInVisible] = useState(false)
  const [tableSettingsData, setTableSettingsData] = useState(null)

  const loadModalSettingsAsync = useCallback(async () => {
    try {
      const loadedModalSettingsData = await Storage.load(ASYNC_STORAGE_MODAL_SETTINGS, false)
      return loadedModalSettingsData || null
    } catch (e) {
      return null
    }
  }, [])

  const testBuyInModal = () => {
    store.PokerModals.setShowBuyIn({ isVisible: true, seatId: 0 })
  }

  const testUserTurnModal = () => {
    if (isUserTurnVisible || isUserRaiseVisible) {
      setUserTurnVisible(false)
      setUserRaiseVisible(false)
    } else {
      setUserTurnVisible(true)
      loadModalSettingsAsync().then(data => {
        if (data) {
          const { preFlop, postFlop } = data
          setTableSettingsData({ preFlop, postFlop })
        }
      })
    }
  }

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
        tableSettingsData={tableSettingsData}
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
