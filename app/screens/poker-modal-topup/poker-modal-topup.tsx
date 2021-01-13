import React, { FunctionComponent as Component, memo, useCallback, useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerModalTopupComponent } from './poker-modal-topup-component'

const PokerModalTopupInternal: Component = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const table = store.PokerTables.activeTable
  const { gameBigBlind, gameSmallBlind, gameTitle, isTopUpAllowed, topUpAvailabilityMessage } = table || { }
  const isVisible = store.PokerTables.showTopup.isVisible

  const topUpModalRef = useRef(null)
  const sliderContent = useRef<string>('0')
  const sliderRef = useRef(null)

  const updateModalUI = useCallback((data) => {
    if (data) {
      const { isTopUpAllowed, userStake, gameMinBuyIn, gameMaxBuyIn, topUpAvailabilityMessage, topUpMessageStatus } = data
      const roundedMinBuyIn = Math.ceil(gameMinBuyIn)
      const roundedMaxBuyIn = Math.floor(gameMaxBuyIn)
      if (userStake || userStake === 0) topUpModalRef.current.setBalance(userStake)
      topUpModalRef.current.setTopUpAvailabilityMessage(topUpAvailabilityMessage)
      topUpModalRef.current.setTopUpMessageStatus(topUpMessageStatus)
      gameMinBuyIn && topUpModalRef.current.setMinBuyInRef(roundedMinBuyIn)
      gameMaxBuyIn && topUpModalRef.current.setMaxBuyInRef(roundedMaxBuyIn)
      gameMinBuyIn && gameMaxBuyIn && topUpModalRef.current.setBuyInData(roundedMinBuyIn, roundedMaxBuyIn)
      topUpModalRef.current.setTopUpLoad(isTopUpAllowed)

      if (isTopUpAllowed && gameMaxBuyIn) {
        sliderContent.current = `${roundedMaxBuyIn}`
        topUpModalRef.current.setTopUpInput(roundedMaxBuyIn)
        topUpModalRef.current.setSliderContent(roundedMaxBuyIn)
      }

      topUpModalRef.current.setIsLoading(false)
    }
  }, [])

  const overrideTopUp = useCallback(async () => {
    await table.getUserTopUpAvailability(table.userSeatId, 1)
  }, [table])

  const onPressTopUp = useCallback(
    async topUpAmount => {
      await table.topUpUserChips(topUpAmount)
      store.PokerTables.setShowTopup(false)
    },
    [table, isVisible],
  )

  useEffect(() => {
    (async () => {
      if (isVisible && table) {
        topUpModalRef.current.show()
        topUpModalRef.current.setIsLoading(true)
        await table.getUserTopUpAvailability(table.userSeatId, 0)
      } else {
        topUpModalRef.current.hide()
      }
    })()
  }, [table, isVisible])

  useEffect(() => {
    updateModalUI(table)
  }, [isTopUpAllowed, topUpAvailabilityMessage])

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
