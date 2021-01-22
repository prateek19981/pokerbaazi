import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { useStores } from '@models'
import { ActivityIndicator, Alert, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { AnimatedCircularProgress } from "react-native-circular-progress"
import { SwipeModal } from '@components'
import { styles } from './poker-modal-rebuy.styles'
import { colors } from '@theme'
import { convertNumberToCommasKLC } from '@utils'

interface PokerModalRebuyProps {
  table: any
}

export const PokerModalRebuy = memo(forwardRef((props: PokerModalRebuyProps, ref) => {
  const { table } = props

  const store = useStores()

  const reBuyRef = useRef(null)
  const balanceInputRef = useRef<TextInput>(null)
  const reBuyAmountRef = useRef<TextInput>(null)
  const loaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<ActivityIndicator>(null)
  const mainContentRef = useRef<View>(null)
  const countDownRef = useRef<TextInput>(null)
  const circularProgressRef = useRef<AnimatedCircularProgress>(null)

  const doubleRebuyRef = useRef<View>(null)
  const doubleRebuyAmountRef = useRef<TextInput>(null)
  const doubleRebuyButtonRef = useRef<View>(null)

  // const errorContainerRef = useRef<View>(null)
  // const erroMsgRef = useRef<TextInput>(null)

  const timerContainerRef = useRef<View>(null)
  const timerRef = useRef(null)
  const isAutoRebuy = useRef(false)

  // FIXME: Make timer a separate ref

  const reBuyData = useRef({
    time: 0,
  }).current

  const setCountDown = useRef(value => {
    countDownRef.current && countDownRef.current.setNativeProps({ text: `${value}` })
    circularProgressRef.current.animate(100 * value / reBuyData.time, 500)
  }).current

  const resetTimer = useRef(() => {
    isAutoRebuy.current = false
    setCountDown(0)
    countDownRef.current.setNativeProps({ text: '' })
    timerRef.current && clearInterval(timerRef.current)
    timerRef.current = null
  }).current

  const hide = () => {
    resetTimer()
    reBuyRef.current.hide()
    // state.setState({ showRebuy: false })
  }

  const cancelRebuy = async () => {
    if (isAutoRebuy.current) {
      isAutoRebuy.current = false
      await table.c.autoReBuyUserChips(false, false, true)
    }
    hide()
  }

  const setData = (data) => {
    loaderContainerRef.current.setNativeProps({ display: 'none' })
    loaderRef.current.setNativeProps({ animating: false })
    reBuyData.time = data.time
    let count = data.time

    if (count) {
      if (!timerRef.current) {
        timerContainerRef.current.setNativeProps({ display: 'flex' })
        timerRef.current = setInterval(() => {
          if (count > 0) { setCountDown(count--) } else { hide() }
        }, 1000)
      }
    } else {
      timerContainerRef.current.setNativeProps({ display: 'none' })
    }

    mainContentRef.current.setNativeProps({ display: 'flex' })
    // errorContainerRef.current.setNativeProps({ display: 'none' })
    balanceInputRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(data.balance)}` })
    reBuyAmountRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(data.reBuyAmount)}  (${convertNumberToCommasKLC(data.reBuyChips)} Chips)` })

    if (data.isDoubleRebuy) {
      doubleRebuyRef.current.setNativeProps({ display: 'flex' })
      doubleRebuyButtonRef.current.setNativeProps({ display: 'flex' })
      doubleRebuyAmountRef.current.setNativeProps({ text: `${data.doubleReBuyAmount}` })
    } else {
      doubleRebuyRef.current.setNativeProps({ display: 'none' })
      doubleRebuyButtonRef.current.setNativeProps({ display: 'none' })
    }

    isAutoRebuy.current = data.isAuto

    // }
    // else {
    //
    //   hide()
    //
    //   Alert.alert('Re Buy', data.message)
    //   // mainContentRef.current.setNativeProps({ display: 'none' })
    //   // errorContainerRef.current.setNativeProps({ display: 'flex' })
    //   // erroMsgRef.current.setNativeProps({ text: `${data.message}` })
    // }

  }

  const show = (data) => {
    // loaderContainerRef.current.setNativeProps({ display: 'flex' })
    // loaderRef.current.setNativeProps({ animating: true })

    if (data.isReBuyAllowed) {
      setData(data)
      reBuyRef.current.show()
    } else {
      hide()
      Alert.alert('Re Buy', data.message)
    }
  }

  const reBuy = async (isDoubleReBuy: boolean) => {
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
  }

  useEffect(() => {
    return () => {
      resetTimer()
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      ref={reBuyRef}
      onBackdropPress={async () => { await cancelRebuy() }}
      onModalHide={async () => { await cancelRebuy() }}
      showHeader={false}
      containerStyle={styles.Modal}
    >
      <View ref={loaderContainerRef} style={styles.LoaderContainer}>
        <ActivityIndicator ref={loaderRef} size={'large'}/>
      </View>

      <View ref={mainContentRef} style={styles.Container}>

        <View style={styles.Header}>
          <View style={styles.Nodge} />
          <Text style={styles.Title}>Re-buy</Text>
        </View>

        <View style={styles.BalanceContainer}>
          <View style={styles.BalanceView}>
            <Text style={styles.Balance}>Balance : </Text>
            <TextInput
              ref={balanceInputRef}
              editable={false}
              underlineColorAndroid={null}
              style={[styles.Balance, styles.BalanceAmt]}
            />
          </View>

          <View ref={timerContainerRef} style={{ display: 'none' }}>
            <AnimatedCircularProgress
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
            <Text style={styles.TopUpTitleText}>Re-buy Cost:   </Text>
            <TextInput
              ref={reBuyAmountRef}
              editable={false}
              underlineColorAndroid={null}
              style={[styles.TopUpText, styles.TopUpAmt]}
            />
          </View>
          <View ref={doubleRebuyRef} style={styles.TopUpContainer}>
            <Text style={styles.TopUpTitleText}>Double Re-buy Cost:   </Text>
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
              activeOpacity={0.6}
              style={styles.TopUpButton}
              onPress={async () => { await reBuy(false) }}>
              <Text style={styles.TopUpButtonText}>Rebuy</Text>
            </TouchableOpacity>
          </View>
          <View ref={doubleRebuyButtonRef} style={styles.TopUpButtonContainer}>
            <TouchableOpacity
              activeOpacity={0.6}
              style={styles.TopUpButton}
              onPress={async () => { await reBuy(true) }}>
              <Text style={styles.TopUpButtonText}>Double Rebuy</Text>
            </TouchableOpacity>
          </View>
        </View>

      </View>

      {/* <View ref={errorContainerRef} style={styles.ErrorMsgContainer}> */}
      {/*  <TextInput */}
      {/*    ref={erroMsgRef} */}
      {/*    style={styles.ErrorText} */}
      {/*    multiline={true} */}
      {/*    editable={false} */}
      {/*    underlineColorAndroid={null}/> */}
      {/* </View> */}

    </SwipeModal>
  )

}),
() => true
)
