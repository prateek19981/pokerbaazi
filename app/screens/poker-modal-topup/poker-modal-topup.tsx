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
  const { topUpLoad, userStake, gameMinBuyIn, gameMaxBuyIn, topUpAvailabilityMessage, topUpMessageStatus, gameBigBlind, gameSmallBlind, gameTitle } = table || {}
  const isVisible = store.PokerTables.showTopup.isVisible

  useEffect(() => {
    if (userStake || userStake === 0) topUpModalRef.current.setBalance(userStake)
  }, [userStake])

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
        table.updateModel(data)
      }
    })()
  }, [table, isVisible])

  useEffect(() => {
    if (topUpLoad !== undefined && gameMaxBuyIn) {
      sliderContent.current = `${gameMaxBuyIn}`
      topUpModalRef.current.setTopUpInput(gameMaxBuyIn)
      topUpModalRef.current.setTopUpLoad(topUpLoad)
      topUpModalRef.current.setIsLoading(false)
    }
  }, [gameMaxBuyIn, topUpLoad, isVisible])

  useEffect(() => {
    gameMinBuyIn && topUpModalRef.current.setMinBuyInRef(gameMinBuyIn)
    gameMaxBuyIn && topUpModalRef.current.setMaxBuyInRef(gameMaxBuyIn)
    gameMinBuyIn && gameMaxBuyIn && topUpModalRef.current.setBuyInData(gameMinBuyIn, gameMaxBuyIn)
  }, [gameMaxBuyIn, gameMinBuyIn])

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
      isVisible && store.PokerTables.setShowTopup(false)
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
