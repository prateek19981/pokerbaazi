import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import debounce from 'lodash/debounce'

import { CircularProgress, SwipeModal } from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC } from '@utils'
import { SNACKBAR_STATUS } from '@constants'
import { useStores } from '@models'
import { Sentry } from '@services'
import { config } from '@config'

import { PokerTableView } from '../../models/poker-tables/poker-table-view'

import { styles } from './poker-modal-rebuy.styles'

interface PokerModalRebuyProps {
  table: PokerTableView
}

export const PokerModalRebuy = memo(forwardRef((props: PokerModalRebuyProps, ref) => {
  const { table } = props

  const store = useStores()

  const reBuyRef = useRef(null)
  const balanceInputRef = useRef<TextInput>(null)
  const reBuyAmountRef = useRef<TextInput>(null)
  const mainContentRef = useRef<View>(null)
  const countDownRef = useRef<TextInput>(null)
  const circularProgressRef = useRef(null)

  const doubleRebuyRef = useRef<View>(null)
  const doubleRebuyAmountRef = useRef<TextInput>(null)
  const doubleRebuyButtonRef = useRef<View>(null)

  const timerContainerRef = useRef<View>(null)
  const timerRef = useRef(null)
  const isAutoRebuy = useRef(false)

  // FIXME: Make timer a separate ref

  const reBuyData = useRef({
    time: 0,
  }).current

  const setCountDown = useRef(value => {
    countDownRef.current && countDownRef.current.setNativeProps({ text: `${value}` })
    circularProgressRef.current && circularProgressRef.current.animate(100 * value / reBuyData.time, 500)
  }).current

  const resetTimer = useRef(() => {
    isAutoRebuy.current = false
    setCountDown(0)
    countDownRef.current && countDownRef.current.setNativeProps({ text: '' })
    timerRef.current && clearInterval(timerRef.current)
    timerRef.current = null
  }).current

  const hide = () => {
    resetTimer()
    if (!reBuyRef?.current) {
      Sentry.log(`Screen: poker-modal-rebuy, method: hide, ref: reBuyRef, refValue: ${reBuyRef}`)
    }
    reBuyRef.current && reBuyRef.current.hide()
  }

  const cancelRebuy = async () => {
    if (isAutoRebuy.current) {
      isAutoRebuy.current = false
      await table.c.autoReBuyUserChips(false, false, true)
    }
    hide()
  }

  const setData = (data) => {
    reBuyData.time = data.time
    let count = data.time

    if (count) {
      if (!timerRef.current) {
        timerRef.current = setInterval(() => {
          if (count > 0) { setCountDown(count--) } else { hide() }
        }, 1000)
        timerContainerRef.current.setNativeProps({ display: 'flex' })
      }
    } else {
      timerContainerRef.current.setNativeProps({ display: 'none' })
    }
    mainContentRef.current.setNativeProps({ display: 'flex' })
    balanceInputRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(data.balance)}` })
    reBuyAmountRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(data.reBuyAmount)} (${convertNumberToCommasKLC(data.reBuyChips)} Chips)` })

    if (data.isDoubleRebuy) {
      doubleRebuyRef.current.setNativeProps({ display: 'flex' })
      doubleRebuyButtonRef.current.setNativeProps({ display: 'flex' })
      doubleRebuyAmountRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(data.doubleReBuyAmount)} (${convertNumberToCommasKLC(data.reBuyChips * 2)} Chips)` })
    } else {
      doubleRebuyRef.current.setNativeProps({ display: 'none' })
      doubleRebuyButtonRef.current.setNativeProps({ display: 'none' })
    }

    isAutoRebuy.current = data.isAuto

  }

  const show = (data) => {
    if (data.isReBuyAllowed) {
      setData(data)
      if (!reBuyRef?.current) {
        Sentry.log(`Screen: poker-modal-rebuy, method: parent show, ref: reBuyRef, refValue: ${reBuyRef}`)
      }
      reBuyRef.current && reBuyRef.current.show()
    } else {
      hide()
      store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.REQUESTED, error: `${data.message}` }, { translate: false })
    }
  }

  const reBuy = debounce(async (isDoubleReBuy: boolean) => {
    if (isAutoRebuy.current) {

      if (isDoubleReBuy) {
        await table.c.autoReBuyUserChips(false, true, false)
      } else {
        await table.c.autoReBuyUserChips(true, false, false)
      }

    } else {
      await table.c.reBuyChips()
    }

    isAutoRebuy.current = false
    hide()
  }, 500)

  useEffect(() => {
    return () => {
      resetTimer()
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      ref={reBuyRef}
      onBackdropPress={cancelRebuy}
      onModalHide={cancelRebuy}
      showHeader={false}
      containerStyle={styles.Modal}
      modalStyle={styles.ModalStyle}
    >

      <View ref={mainContentRef} style={styles.Container}>

        <View style={styles.Header}>
          <View style={styles.Nodge} />
          <Text style={styles.Title}>Re-buy</Text>
        </View>

        <View style={styles.BalanceContainer}>
          <View style={styles.BalanceView}>
            <Text style={styles.Balance}>Balance: </Text>
            <TextInput
              ref={balanceInputRef}
              editable={false}
              underlineColorAndroid={null}
              style={[styles.Balance, styles.BalanceAmt]}
            />
          </View>

          <View ref={timerContainerRef} style={{ display: 'none' }}>
            <CircularProgress
              ref={circularProgressRef}
              rotation={0}
              size={40}
              width={2}
              fill={100}
              prefill={100}
              tintColor={colors.palette.blue06}
              backgroundColor={colors.palette.black1A}
            />
            <TextInput
              ref={countDownRef}
              style={styles.ProgressNumber}
              pointerEvents={'none'}
              editable={false}
              underlineColorAndroid={null}
            />
          </View>
        </View>

        <View style={styles.ReBuyAmountContainer}>
          <View style={styles.TopUpContainer}>
            <Text style={styles.TopUpTitleText}>Re-buy cost: </Text>
            <TextInput
              ref={reBuyAmountRef}
              editable={false}
              underlineColorAndroid={null}
              style={[styles.TopUpText, styles.TopUpAmt]}
            />
          </View>
          <View ref={doubleRebuyRef} style={styles.TopUpContainer}>
            <Text style={styles.TopUpTitleText}>Double Re-buy cost: </Text>
            <TextInput
              ref={doubleRebuyAmountRef}
              style={[styles.TopUpText, styles.TopUpAmt]}
              editable={false}
              underlineColorAndroid={null}
            />
          </View>
        </View>

        <View style={styles.ReBuyButtonContainer}>
          <View style={styles.TopUpButtonContainer}>
            <TouchableOpacity
              activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              style={styles.TopUpButton}
              onPress={() => reBuy(false) }>
              <Text style={styles.TopUpButtonText}>Rebuy</Text>
            </TouchableOpacity>
          </View>
          <View ref={doubleRebuyButtonRef} style={styles.TopUpButtonContainer}>
            <TouchableOpacity
              activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              style={styles.TopUpButton}
              onPress={() => reBuy(true) }>
              <Text style={styles.TopUpButtonText}>Double Rebuy</Text>
            </TouchableOpacity>
          </View>
        </View>

      </View>

    </SwipeModal>
  )

}),
() => true)
