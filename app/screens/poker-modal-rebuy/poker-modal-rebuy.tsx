import React, { FunctionComponent as Component, useEffect, useRef } from 'react'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerModalRebuyComponent } from './poker-modal-rebuy-component'

export const PokerModalRebuy: Component = observer(props => {
  const store = useStores()
  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showReBuy.isVisible
  const reBuyModalRef = useRef(null)

  const { isReBuyAllowed, reBuyAvailabilityMessage } = table || { }

  useEffect(() => {
    (async () => {
      if (isVisible && table) {
        reBuyModalRef.current.show()
        // reBuyModalRef.current.setIsLoading(true)
        // await table.getUserTopUpAvailability(0)
      } else {
        reBuyModalRef.current.hide()
      }
    })()
  }, [table, isVisible])

  useEffect(() => {

  }, [isReBuyAllowed, reBuyAvailabilityMessage])

  // const sendRebuyReq = async () => {
  //   await table.c.reBuyChips()
  //   onCloseModal && onCloseModal()
  // }
  // const sendDoubleRebuyReq = async () => {
  //   // await table.c.autoReBuyUserChips()
  //   onCloseModal && onCloseModal()
  // }
  // useEffect(() => {
  //   let timeout
  //   if (progressPercents / 5 > 0) {
  //     timeout = setTimeout(function() {
  //       setProgressPercents(prevState => prevState - 5)
  //     }, 1000)
  //   } else {
  //     // visible && setProgressPercents(0)
  //     onCloseModal && onCloseModal()
  //   }
  //
  //   return () => {
  //     clearTimeout(timeout)
  //     if (!visible) setProgressPercents(100)
  //   }
  // }, [progressPercents, visible, onCloseModal])

  return (
    <PokerModalRebuyComponent
      ref={reBuyModalRef}
    />
  )
})
