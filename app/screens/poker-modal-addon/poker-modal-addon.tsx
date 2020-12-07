import React, { FunctionComponent as Component, useCallback, useEffect, useRef } from 'react'
import { PokerModalAddonProps } from './poker-modal-addon.props'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerModalAddonComponent } from './poker-modal-add-on-component'

export const PokerModalAddon: Component<PokerModalAddonProps> = observer(props => {
  const store = useStores()
  const addOnModalRef = useRef(null)

  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showAddOn.isVisible

  const { isAddOnAllowed, addOnAvailabilityMessage } = table || { }

  const sendAddOnReq = async () => {
    await table.addOnUserChips()
  }

  const updateModalUI = useCallback((data) => {
    addOnModalRef.current.setTopUpData(data.addOnAmount, data.balance)
  }, [])

  useEffect(() => {
    (async () => {
      if (isVisible && table) {
        addOnModalRef.current.show()
        addOnModalRef.current.setIsLoading(true)
        await table.getUserAddOnAvailability(0)
        addOnModalRef.current.setIsLoading(false)
      } else {
        addOnModalRef.current.hide()
      }
    })()
  }, [table, isVisible])

  useEffect(() => {
    updateModalUI(table)
  }, [isAddOnAllowed, addOnAvailabilityMessage])

  return (
    <PokerModalAddonComponent
      ref={addOnModalRef}
      sendAddOnReq={sendAddOnReq}
    />
  )
})
