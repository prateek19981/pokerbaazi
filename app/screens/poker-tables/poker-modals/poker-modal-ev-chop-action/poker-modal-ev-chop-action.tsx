import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CircularProgress, CircularProgressRef, CustomImageBackground, CustomText, CustomTextInput } from '@components'
import { PokerTableType } from '@models'
import { colors } from '@theme'
import { images } from '@utils'

import { ActionButtonImage } from '../poker-modal-player-action/components'

import { styles } from './poker-modal-ev-chop-action.styles'

export interface PokerModalEVChopActionRef {
  show: (arg1: ObjectType) => void
  hide: () => void
}

export interface PokerModalEVChopActionProps {
  table: PokerTableType
}

export const PokerModalEVChopAction = memo(forwardRef((props: PokerModalEVChopActionProps, ref: Ref<PokerModalEVChopActionRef>) => {
  const { table } = props

  const [isVisible, setVisible] = useState(false)
  const [payOut, setPayOut] = useState(0)
  const [potAmount, setPotAmount] = useState(0)
  const [totalTime, setTotalTime] = useState(0)
  const [countTimer, setCountTimer] = useState('')

  const timer = useRef<any>(null)
  const circularProgressRef = useRef<CircularProgressRef>(null)

  const applyEVChop = useCallback(() => {
    table.c?.gameEvChopAction(true)
  }, [table.c])

  const rejectEVChop = useCallback(() => {
    table.c?.gameEvChopAction(false)
  }, [table.c])

  const hide = (): void => {
    setVisible(false)
  }

  const setCountDown = useRef((value) => {
    setCountTimer(`${value}`)
  }).current

  const setData = useRef(actionData => {
    const { potAmount: pAmount, payOut: pOut, displayTime } = actionData
    const endingTimestamp = Date.now() + displayTime
    setPayOut(pOut)
    setPotAmount(pAmount)
    setCountDown(displayTime / 1000)
    setTotalTime(displayTime)

    let timingTextValue = Math.round(Math.max(0, displayTime) / 1000)

    setTimeout(() => {

      clearInterval(timer.current)

      // eslint-disable-next-line require-await
      timer.current = setInterval(async () => {
        const currentTime = Math.round(Math.max(0, endingTimestamp - Date.now()) / 1000)

        if (timingTextValue !== currentTime) {

          timingTextValue = currentTime
          setCountDown(currentTime)

          if (currentTime === 0) {
            clearInterval(timer.current)
            timer.current = null
            hide()
          }
        }

      }, 1000)
    }, 50)
  }).current

  const show = (data: ObjectType): void => {
    setVisible(true)
    setData(data)
  }

  useEffect(() => {
    circularProgressRef.current?.animate((parseInt(countTimer) / totalTime) * 100000)
  }, [countTimer, totalTime])

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  return (
    <View style={styles.Container}>
      <ActionButtonImage
        onPress={rejectEVChop}
        imageSource={images.image_no_ev_cta_bg}
        customStyle={styles.ButtonNoChop}
        title={'Decline EV'}
      />
      <CustomImageBackground source={images.image_ev_timer_bg} style={styles.ImageBackground} contentFit={'contain'} >
        <CustomImageBackground source={images.image_timer} style={styles.H40}>
          <CircularProgress
            ref={circularProgressRef}
            size={14}
            width={3}
            value={100}
            tintColorSecondary={colors.palette.green4E}
            tintColor={colors.palette.redE1B}
            initialValue={100}
          />
          <CustomTextInput
            defaultValue={countTimer}
            style={styles.ProgressNumber}
            textAlignVertical={'center'}
            editable={false}
          />
        </CustomImageBackground>
        <View>
          <View style={styles.Pot}>
            <CustomText style={styles.TotalPot}>Pot:</CustomText>
            <CustomText style={styles.PotAmount}> {potAmount}</CustomText>
          </View>
        </View>
      </CustomImageBackground>
      <ActionButtonImage
        onPress={applyEVChop}
        imageSource={images.image_ev_cta_bg}
        customStyle={styles.ButtonChop}
        title={'Accept EV'}
        subtitle={`${payOut >= 100 ? Math.floor(payOut) : payOut}`}
      />
    </View>
  )
}),
() => true)

PokerModalEVChopAction.displayName = 'PokerModalEVChopAction'
