import React, { forwardRef, FunctionComponent, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { useStores } from '@models'

import { styles } from './tutorial-modal.styles'
import { TutorialModalProps } from './tutorial-modal.props'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'
import { CashierItem } from './components/cashier/cashier-item'
import { LobbyHomeItem } from './components/lobby-home/lobby-home-item'
import { AddCashItem } from './components/add-cash/add-cash-item'
import { PaymentMethodItem } from './components/payment-method/payment-method-item'
import { WithdrawItem } from './components/withdraw/withdraw-item'

export const TutorialModal: FunctionComponent<TutorialModalProps> = observer((props: TutorialModalProps, ref) => {
  // console.log('props: ', props)
  const { appNavRef } = props
  const store = useStores()
  const { setShowTutorial, currentScreen } = store.AuthStore
  const onBackdropPress = () => {
    setShowTutorial(false)
  }
  const renderTutorialItem = useCallback(() => {
    if (currentScreen === 'LobbyHome') {
      return <LobbyHomeItem appNavRef={appNavRef}/>
    } else if (currentScreen === 'Cashier') {
      return <CashierItem appNavRef={appNavRef}/>
    } else if (currentScreen === 'Add Cash') {
      return <AddCashItem appNavRef={appNavRef}/>
    } else if (currentScreen === 'Payment') {
      return <PaymentMethodItem appNavRef={appNavRef}/>
    } else if (currentScreen === 'Withdraw') {
      return <WithdrawItem appNavRef={appNavRef}/>
    }
    return null
  }, [currentScreen])

  // const handleOnBackdropPress = () = {}

  return (
    <SwipeModal
      isVisible={true}
      onBackdropPress={onBackdropPress}
      inOutAnimation={'fade'}
      animationDuration={0}
      // onModalHide={() => {}}
      showHeader={false}
      containerStyle={styles.ModalContainer}
    >
      {currentScreen ? renderTutorialItem() : null}

    </SwipeModal>
  )
})
