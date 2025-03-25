import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'

import { CircularProgress, CustomPressable, CustomText, CustomTextInput, StateRestrictNudge, SwipeModal } from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC } from '@utils'
import { SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { PokerTableType, useStores } from '@models'

import { styles } from './poker-modal-rebuy.styles'

interface PokerModalRebuyProps {
  table: PokerTableType
}

export const PokerModalRebuy = memo(forwardRef((props: PokerModalRebuyProps, ref) => {
  const { table } = props

  const store = useStores()

  const reBuyRef = useRef(null)
  const balanceInputRef = useRef(null)
  const reBuyAmountRef = useRef(null)
  const mainContentRef = useRef<View>(null)
  const countDownRef = useRef(null)
  const circularProgressRef = useRef(null)

  const doubleRebuyRef = useRef<View>(null)
  const doubleRebuyAmountRef = useRef(null)
  const doubleRebuyButtonRef = useRef<View>(null)

  const timerContainerRef = useRef<View>(null)
  const timerRef = useRef(null)
  const isAutoRebuy = useRef(false)

  // FIXME: Make timer a separate ref

  const reBuyData = useRef({
    time: 0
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
    reBuyRef.current?.hide()
  }

  const cancelRebuy = async () => {
    if (isAutoRebuy.current) {
      isAutoRebuy.current = false
      await table.c.autoReBuyUserChips(false, false, table?.newGameEngine ? false : true)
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
        timerContainerRef.current?.setNativeProps({ display: 'flex' })
      }
    } else {
      timerContainerRef.current?.setNativeProps({ display: 'none' })
    }
    mainContentRef.current?.setNativeProps({ display: 'flex' })
    balanceInputRef.current?.setNativeProps({ text: `${convertNumberToCommasKLC(data.balance)}` })
    reBuyAmountRef.current?.setNativeProps({ text: `${convertNumberToCommasKLC(data.reBuyAmount)} (${convertNumberToCommasKLC(data.reBuyChips)} Chips)` })

    if (data.isDoubleRebuy) {
      doubleRebuyRef.current?.setNativeProps({ display: 'flex' })
      doubleRebuyButtonRef.current?.setNativeProps({ display: 'flex' })
      doubleRebuyAmountRef.current?.setNativeProps({ text: `${convertNumberToCommasKLC(data.doubleReBuyAmount)} (${convertNumberToCommasKLC(data.reBuyChips * 2)} Chips)` })
    } else {
      doubleRebuyRef.current?.setNativeProps({ display: 'none' })
      doubleRebuyButtonRef.current?.setNativeProps({ display: 'none' })
    }

    isAutoRebuy.current = data.isAuto

  }

  const show = (data) => {
    if (data.isReBuyAllowed) {
      setData(data)
      reBuyRef?.current && reBuyRef.current.show()
    } else {
      hide()
      store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.REQUESTED, error: `${data.message}` }, { translate: false, priority: ToasterPriority.HIGH })
    }
  }

  const reBuy = async (isDoubleReBuy: boolean) => {
    if (isAutoRebuy.current) {
      await table.c.autoReBuyUserChips(!isDoubleReBuy, isDoubleReBuy, false)
    } else {
      await table.c.reBuyChips()
    }

    isAutoRebuy.current = false
    hide()
  }

  useEffect(() => () => {
    resetTimer()
  }, [])

  useImperativeHandle(ref, () => ({ show, hide }))

  const stateRestrictionInfo = store.AppStateStore.getUserStateRestrictedInfo('TABLE_TOP_UP')

  return (
    <SwipeModal
      tag={'PokerModalRebuy'}
      ref={reBuyRef}
      onBackdropPress={cancelRebuy}
      onModalHide={cancelRebuy}
      showHeader={false}
      containerStyle={styles.Modal}
      modalStyle={styles.ModalStyle}
    >

      <View ref={mainContentRef} style={[styles.Container, stateRestrictionInfo?.nudgeVisible && styles.ContainerRestricted]}>

        <View style={styles.Header}>
          <View style={styles.Bar} />
          <CustomText style={styles.Title}>Re-buy</CustomText>
        </View>

        <View style={styles.BalanceContainer}>
          <View style={styles.BalanceView}>
            <CustomText style={styles.Balance}>Balance: </CustomText>
            <CustomTextInput
              ref={balanceInputRef}
              editable={false}
              underlineColorAndroid={null}
              style={[styles.Balance, styles.BalanceAmt]}
            />
          </View>

          <View ref={timerContainerRef} style={styles.Hidden}>
            <CircularProgress
              ref={circularProgressRef}
              size={20}
              width={2}
              value={100}
              tintColor={colors.palette.blue06}
              backgroundColor={colors.palette.black}
            />
            <CustomTextInput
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
            <CustomText style={styles.TopUpTitleText}>Re-buy cost: </CustomText>
            <CustomTextInput
              ref={reBuyAmountRef}
              editable={false}
              underlineColorAndroid={null}
              style={[styles.TopUpText, styles.TopUpAmt]}
            />
          </View>
          <View ref={doubleRebuyRef} style={styles.TopUpContainer}>
            <CustomText style={styles.TopUpTitleText}>Double Re-buy cost: </CustomText>
            <CustomTextInput
              ref={doubleRebuyAmountRef}
              style={[styles.TopUpText, styles.TopUpAmt]}
              editable={false}
              underlineColorAndroid={null}
            />
          </View>
        </View>

        {stateRestrictionInfo?.nudgeVisible && (
          <StateRestrictNudge
            title={stateRestrictionInfo?.title}
            subTitle={stateRestrictionInfo?.subTitle}
            isRestricted={stateRestrictionInfo?.isRestricted}
            isDark
            style={styles.StateRestrictNudge}
          />
        )}

        <View style={styles.ReBuyButtonContainer}>
          <View style={styles.TopUpButtonContainer}>
            <CustomPressable useRn={true} style={styles.TopUpButton} onPress={() => reBuy(false) }>
              <CustomText style={styles.TopUpButtonText}>Rebuy</CustomText>
            </CustomPressable>
          </View>
          <View ref={doubleRebuyButtonRef} style={styles.TopUpButtonContainer}>
            <CustomPressable useRn={true} style={styles.TopUpButton} onPress={() => reBuy(true) }>
              <CustomText style={styles.TopUpButtonText}>Double Rebuy</CustomText>
            </CustomPressable>
          </View>
        </View>

      </View>

    </SwipeModal>
  )

}),
() => true)

PokerModalRebuy.displayName = 'PokerModalRebuy'
