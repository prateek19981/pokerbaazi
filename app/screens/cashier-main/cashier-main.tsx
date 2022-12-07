import React from 'react'
import { observer } from 'mobx-react-lite'
import { Device } from '@baazi-games/rn-utils-device'
import { useStores } from '@models'

export interface CashierMainProps {}

const getCashierScreen = () => {
  if (Device.isFull) {
    return require ('./cashier-main-full/cashier-main').CashierMain
  } else {
    return require ('./cashier-main-free/cashier-main').CashierMain
  }
}

export const CashierMain: React.FunctionComponent<CashierMainProps> = observer(() => {
  const store = useStores()

  if (store.isTableFocused) {
    return null
  }

  const CashierScreen = getCashierScreen()
  return <CashierScreen />
})
