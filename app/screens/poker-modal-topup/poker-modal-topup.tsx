import React, { FunctionComponent as Component, memo, useCallback, useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerModalTopupComponent } from './poker-modal-topup-component'

const PokerModalTopupInternal: Component = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const table = store.PokerTables.getActiveTable()
  const { gameBigBlind, gameSmallBlind, gameTitle } = table || {}
  const isVisible = store.PokerTables.showTopup.isVisible

  const topUpModalRef = useRef(null)
  const sliderContent = useRef<string>('0')
  const sliderRef = useRef(null)

  const updateModalUI = useRef((data) => {
    if (data) {
      const { topUpLoad, userStake, gameMinBuyIn, gameMaxBuyIn, topUpAvailabilityMessage, topUpMessageStatus } = data
      if (userStake || userStake === 0) topUpModalRef.current.setBalance(userStake)
      topUpModalRef.current.setTopUpAvailabilityMessage(topUpAvailabilityMessage)
      topUpModalRef.current.setTopUpMessageStatus(topUpMessageStatus)
      gameMinBuyIn && topUpModalRef.current.setMinBuyInRef(gameMinBuyIn)
      gameMaxBuyIn && topUpModalRef.current.setMaxBuyInRef(gameMaxBuyIn)
      gameMinBuyIn && gameMaxBuyIn && topUpModalRef.current.setBuyInData(gameMinBuyIn, gameMaxBuyIn)
      if (topUpLoad !== undefined && gameMaxBuyIn) {
        sliderContent.current = `${gameMaxBuyIn}`
        topUpModalRef.current.setTopUpInput(gameMaxBuyIn)
        topUpModalRef.current.setTopUpLoad(topUpLoad)
        topUpModalRef.current.setIsLoading(false)
      }
    }
  }).current

  useEffect(() => {
    (async () => {
      if (isVisible && table) {
        topUpModalRef.current.setIsLoading(true)
        const data = await table.c.getUserTopUpAvailability(table.seatId, 0)
        table.updateModel(data)
      }
    })()
  }, [table, isVisible])

  useEffect(() => {
    if (topUpModalRef.current) {
      isVisible ? topUpModalRef.current.show() : topUpModalRef.current.hide()
    }
  }, [isVisible])

  const overrideTopUp = useCallback(async () => {
    const data = await table.c.getUserTopUpAvailability(table.seatId, 1)
    table.updateModel(data)
  }, [table])

  const onPressTopUp = useCallback(
    async topUp => {
      const data = await table.c.topUpUserChips(topUp)
      table.updateModel(data)
      store.PokerTables.setShowTopup(false)
    },
    [table, isVisible],
  )

  return (
    <PokerModalTopupComponent
      ref={topUpModalRef}
      overrideTopUp={overrideTopUp}
      onPressTopUp={onPressTopUp}
      gameBigBlind={gameBigBlind}
      gameSmallBlind={gameSmallBlind}
      gameTitle={gameTitle} />
  )
})

export const PokerModalTopup = memo(PokerModalTopupInternal)
