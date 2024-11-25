import { IEvChopData } from '@baazi-games/connector-services'
import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CircularProgress, CircularProgressRef, CustomFastText, CustomImageBackground, CustomTextInput } from '@components'
import { PokerTableType } from '@models'
import { colors } from '@theme'
import { images } from '@utils'

import { ActionButtonImage } from '../poker-modal-player-action/components'

import { styles } from './poker-modal-ev-chop-action.styles'

export interface PokerModalEVChopActionRef {
  show: (data: IEvChopData) => void
  hide: () => void
}

interface PokerModalEVChopActionProps {
  ref: Ref<PokerModalEVChopActionRef>
  table: PokerTableType
}

export const PokerModalEVChopAction: React.FunctionComponent<PokerModalEVChopActionProps> = memo(forwardRef((props, ref) => {

  const { table } = props
  const [isVisible, setVisible] = useState(false)
  const [payOut, setPayOut] = useState(0)
  const [potAmount, setPotAmount] = useState(0)
  const [totalTime, setTotalTime] = useState(0)
  const timer = useRef<Timeout>(null)
  const circularProgressRef = useRef<CircularProgressRef>(null)
  const [countTimer, setCountTimer] = useState('')

  const applyEVChop = useRef(() => {
    table.c?.gameEvChopAction(true)
  }).current

  const rejectEVChop = useRef(() => {
    table.c?.gameEvChopAction(false)
  }).current

  const setCountDown = useRef((value: number) => {
    setCountTimer(`${value}`)
  }).current

  const hide = useRef((): void => {
    setVisible(false)
  }).current

  const setData = useRef((actionData: IEvChopData) => {
    const { potAmount: evPotAmount, payOut: evPayOut, displayTime } = actionData
    const endingTimestamp = Date.now() + displayTime
    setPayOut(evPayOut)
    setPotAmount(evPotAmount)
    setCountDown(displayTime / 1000)
    setTotalTime(displayTime)

    let timingTextValue = Math.round(Math.max(0, displayTime) / 1000)

    setTimeout(() => {
      if (timer.current) {
        clearInterval(timer.current)
      }
      timer.current = setInterval(() => {
        const currentTime = Math.round(Math.max(0, endingTimestamp - Date.now()) / 1000)
        if (timingTextValue !== currentTime) {
          timingTextValue = currentTime
          setCountDown(currentTime)
          if (currentTime === 0) {
            if (timer.current) {
              clearInterval(timer.current)
            }
            timer.current = null
            hide()
          }
        }
      }, 1000)
    }, 50)
  }).current

  const show = useRef((data: IEvChopData): void => {
    setVisible(true)
    setData(data)
  }).current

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
            underlineColorAndroid={colors.palette.transparent}
          />
        </CustomImageBackground>
        <View>
          <View style={styles.Pot}>
            <CustomFastText style={styles.TotalPot}>Pot:</CustomFastText>
            <CustomFastText style={styles.PotAmount}> {potAmount}</CustomFastText>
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
