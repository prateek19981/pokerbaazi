import React, { FunctionComponent as Component, memo, useCallback, useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerModalTopupComponent } from './poker-modal-topup-component'

const PokerModalTopupInternal: Component = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const topUpModalRef = useRef(null)
  const sliderContent = useRef<string>('0')
  const sliderRef = useRef(null)

  const table = store.PokerTables.getActiveTable()
  const { topUpLoad, balance, minBuyIn, maxBuyIn, topUpAvailabilityMessage, topUpMessageStatus, gameBigBlind, gameSmallBlind, gameTitle } = table || {}
  const isVisible = store.PokerTables.showTopup.isVisible

  useEffect(() => {
    if (balance || balance === 0) topUpModalRef.current.setBalance(balance)
  }, [balance])

  useEffect(() => {
    topUpModalRef.current.setTopUpAvailabilityMessage(topUpAvailabilityMessage)
  }, [topUpAvailabilityMessage])

  useEffect(() => {
    topUpModalRef.current.setTopUpMessageStatus(topUpMessageStatus)
  }, [topUpMessageStatus])

  useEffect(() => {
    (async () => {
      if (isVisible && table) {
        topUpModalRef.current.setIsLoading(true)
        const data = await table.c.getUserTopUpAvailability(table.seatId, 0)
        table.setTopUpInitDetails(data)
      }
    })()
  }, [table, isVisible])

  useEffect(() => {
    if (topUpLoad !== undefined && maxBuyIn) {
      sliderContent.current = `${maxBuyIn}`
      topUpModalRef.current.setTopUpInput(maxBuyIn)
      topUpModalRef.current.setTopUpLoad(topUpLoad)
      topUpModalRef.current.setIsLoading(false)
    }
  }, [maxBuyIn, topUpLoad, isVisible])

  useEffect(() => {
    minBuyIn && topUpModalRef.current.setMinBuyInRef(minBuyIn)
    maxBuyIn && topUpModalRef.current.setMaxBuyInRef(maxBuyIn)
    minBuyIn && maxBuyIn && topUpModalRef.current.setBuyInData(minBuyIn, maxBuyIn)
  }, [maxBuyIn, minBuyIn])

  useEffect(() => {
    if (topUpModalRef.current) {
      isVisible ? topUpModalRef.current.show() : topUpModalRef.current.hide()
    }
  }, [isVisible])

  const overrideTopUp = useCallback(async () => {
    const data = await table.c.getUserTopUpAvailability(table.seatId, 1)
    table.setTopUpInitDetails(data)
  }, [table])

  const onPressTopUp = useCallback(
    async topUp => {
      const data = await table.c.topUpUserChips(topUp)
      table.setTopUpConfirmationDetails(data)
      isVisible && store.PokerTables.setShowTopup(false)
    },
    [table, isVisible],
  )

  return (
    <PokerModalTopupComponent
      ref={topUpModalRef}
      overrideTopUp={overrideTopUp}
      onPressTopUp={onPressTopUp}
      gameBigBlind = {gameBigBlind}
      gameSmallBlind = {gameSmallBlind}
      gameTitle={gameTitle}
    />
  )
})

export const PokerModalTopup = memo(PokerModalTopupInternal)
