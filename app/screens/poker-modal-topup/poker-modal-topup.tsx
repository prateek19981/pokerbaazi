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
  const { topUpLoad, balance, minBuyIn, maxBuyIn, topUpAvailabilityMessage, topUpMessageStatus } = table || {}
  const isVisible = store.PokerModals.showTopup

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
        await table.getUserTopUpAvailability(0)
      }
    })()
  }, [table, isVisible])

  useEffect(() => {
    if (topUpLoad !== undefined && maxBuyIn) {
      sliderContent.current = `${maxBuyIn}`
      topUpModalRef.current.setTopUpInput(maxBuyIn)
      // inputRef.current && inputRef.current.setNativeProps({ text: `${maxBuyIn}` })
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

  const overrideTopUp = useCallback(() => {
    table.getUserTopUpAvailability(1)
  }, [table])

  const onPressTopUp = useCallback(
    async topUp => {
      await table.topUpUserChips(topUp)
      isVisible && store.PokerModals.setShowTopup(false)
    },
    [table, isVisible],
  )

  return <PokerModalTopupComponent ref={topUpModalRef} overrideTopUp={overrideTopUp} onPressTopUp={onPressTopUp} />
})

export const PokerModalTopup = memo(PokerModalTopupInternal)
