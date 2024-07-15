import { CircularProgress, CustomImageBackground, CustomText, CustomTextInput } from '@components'
import { colors } from '@theme'
import { images } from '@utils'
import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { ActionButtonImage } from '../poker-modal-player-action/components'
import { styles } from './poker-modal-ev-chop-action.styles'

export interface PokerModalEVChopActionProps {
  ref: Ref<{ show: (arg1) => void, hide: () => void }>
  table: PokerTableView | PokerTableViewNew
}

export const PokerModalEVChopAction: React.FunctionComponent<PokerModalEVChopActionProps> = memo(forwardRef((props, ref) => {

  const { table } = props
  const [isVisible, setVisible] = useState(false)
  const [payOut, setPayOut] = useState(0)
  const [potAmount, setPotAmount] = useState(0)
  const [totalTime, setTotalTime] = useState(0)
  const timer = useRef(null)
  const circularProgressRef = useRef(null)
  const [countTimer, setCountTimer] = useState('')
  const applyEVChop = useCallback(() => {
    table.c?.gameEvChopAction(true)
  }, [])

  const rejectEVChop = useCallback(() => {
    table.c?.gameEvChopAction(false)
  }, [])

  const show = (data) => {
    setVisible(true)
    setData(data)
  }

  const hide = () => {
    setVisible(false)
  }

  const setCountDown = useRef((value) => {
    setCountTimer(`${value}`)
  }).current

  const setData = useRef(actionData => {
    const { potAmount, payOut, displayTime } = actionData
    const endingTimestamp = Date.now() + displayTime
    setPayOut(payOut)
    setPotAmount(potAmount)
    setCountDown(displayTime / 1000)
    setTotalTime(displayTime)

    let timingTextValue = Math.round(Math.max(0, displayTime) / 1000)

    setTimeout(() => {

      clearInterval(timer.current)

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
        imageSource={images['image_no_ev_cta_bg']}
        customStyle={styles.ButtonNoChop}
        title={'Decline EV'}
      />
      <CustomImageBackground source={images['image_ev_timer_bg']} style={styles.ImageBackground} contentFit={'contain'} >
        <CustomImageBackground source={images['image_timer']} style={styles.H40}>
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
            underlineColorAndroid={null}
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
        imageSource={images['image_ev_cta_bg']}
        customStyle={styles.ButtonChop}
        title={`Accept EV`}
        subtitle={`${payOut >= 100 ? Math.floor(payOut) : payOut}`}
      />
    </View>
  )
}),
() => true)
