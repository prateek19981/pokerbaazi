import React from 'react'
import { Device } from '@baazi-games/rn-utils-device'

export interface CashierMainProps {}

const getCashierScreen = () => {
  if (Device.isFull) {
    return require ('./cashier-main-full/cashier-main').CashierMain
  } else {
    return require ('./cashier-main-free/cashier-main').CashierMain
  }
}

export const CashierMain: React.FunctionComponent<CashierMainProps> = () => {
  const CashierScreen = getCashierScreen()
  const store = useStores()

  if (store.isTableFocused) {
    return null
  }

  return <CashierScreen />
}
