import React from 'react'
import { observer } from 'mobx-react-lite'
import { Device } from '@baazi-games/rn-utils-device'
import { useIsFocused } from '@react-navigation/native'

export interface CashierMainProps {}

const getCashierScreen = () => {
  if (Device.isFull) {
    return require ('./cashier-main-full/cashier-main').CashierMain
  } else {
    return require ('./cashier-main-free/cashier-main').CashierMain
  }
}

export const CashierMain: React.FunctionComponent<CashierMainProps> = observer(() => {

  const isFocused = useIsFocused()

  const CashierScreen = getCashierScreen()

  if (!isFocused) {
    return null
  }

  return <CashierScreen />
})
