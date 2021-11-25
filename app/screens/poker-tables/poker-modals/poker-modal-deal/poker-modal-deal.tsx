import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef } from 'react'
import { View, Text, TextInput, Easing, Animated, TouchableOpacity } from 'react-native'
import { Button } from 'react-native-elements'

import { CheckboxButtonGlow, CircularProgress, CustomImage, SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'
import { translate } from '@translate'
import { config } from '@config'

import { PokerModalDealProps } from './poker-modal-deal.props'

import { styles } from './poker-modal-deal.style'

const tableHeader = ['Rank', 'Player', 'Stack', 'Payout', 'ICM', 'Deal']
const maximumPlayer = 8
const dealInfoLabels = ['rank', 'userName', 'chips', 'payout', 'icm', 'dealStatus']

export const PokerModalDeal = memo(forwardRef((props: PokerModalDealProps, ref) => {
  const { table, modals } = props
  const swipeModalRef = useRef(null)
  const agreeIcmButton = useRef(null)
  const rejectDealButton = useRef(null)
  const glowButtonRef = useRef(null)
  const dealAcceptedState = useRef(false)
  const isBackdropPressEnabled = useRef(true)
  const circularProgressRef = useRef(null)
  const countDownRef = useRef(null)
  const countDownContainerRef = useRef(null)
  const totalProgressValue = useRef(0)
  const previousDeal = useRef(null)
  const highlightTimeline = new Animated.Value(0)

  const rowsData = []
  for (let i = 0; i < maximumPlayer; i++) {
    const info = dealInfoLabels.map((label) => {
      if (label === 'dealStatus') {
        return { label, check: { ref: { current: null } }, cross: { ref: { current: null } } }
      } else if (label === 'icm') {
        return { label, ref: { current: null }, iconRef: { current: null } }
      } else {
        return { label, ref: { current: null } }
      }
    })
    rowsData.push({ info, ref: { current: null }, bgRef: { current: null } })
  }

  const hideMovementIcon = useRef(() => {
    rowsData.forEach((row) => {
      row.bgRef.current.setNativeProps({ style: { backgroundColor: colors.palette.transparent } })
      row.info && row.info.forEach((cell) => {
        cell.iconRef && cell.iconRef.current && cell.iconRef.current.setNativeProps({ display: 'none' })
      })
    })
  }).current

  const setDealsData = (deals) => {
    rowsData.forEach((row, index) => {
      if (deals[index]) {
        row.ref.current.setNativeProps({ display: 'flex' })
        row.info && row.info.forEach((cell) => {
          const isNumberValue = ['chips', 'payout', 'icm'].includes(cell.label)
          let value = deals[index]?.[cell.label]
          if (cell.label === 'icm' && previousDeal.current) {
            const previousValue = (previousDeal.current.find(item => item.userName === deals[index]?.['userName']) || { icm: value })['icm']
            const color = value > previousValue ? colors.palette.green4C : value < previousValue ? colors.palette.red06 : colors.palette.transparent
            row.bgRef.current.setNativeProps({ style: { backgroundColor: color } })
            cell.iconRef.current && cell.iconRef.current.setNativeProps({
              display: value === previousValue ? 'none' : 'flex',
              source: value > previousValue ? images['image_up_green_icon'] : images['image_down_red_icon'],
              style: { marginBottom: value > previousValue ? 2 : 0 }
            })
          }
          if (isNumberValue) {
            value = convertNumberToCommasKLC(value, false, true)
          }
          if (cell.label === 'dealStatus') {
            if (value) {
              cell.check.ref.current.setNativeProps({ display: 'flex' })
              cell.cross.ref.current.setNativeProps({ display: 'none' })
            } else {
              cell.cross.ref.current.setNativeProps({ display: 'flex' })
              cell.check.ref.current.setNativeProps({ display: 'none' })
            }
          } else {
            cell.ref.current.setNativeProps({
              text: `${value || (isNumberValue ? 0 : '')}`,
              color: deals[index]['isCurrentUser'] ? colors.palette.yellow85 : colors.palette.white
            })
          }
        })
      } else {
        row.ref.current.setNativeProps({ display: 'none' })
      }
    })
    previousDeal.current = deals
    Animated.timing(highlightTimeline, {
      toValue: 1,
      duration: 1000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start(() => {
      highlightTimeline.setValue(0)
      hideMovementIcon()
    })
  }

  const setButtonType = (buttonType) => {
    if (buttonType === 1) {
      isBackdropPressEnabled.current = true
      countDownContainerRef.current && countDownContainerRef.current.setNativeProps({ display: 'none' })
      agreeIcmButton.current && agreeIcmButton.current.setNativeProps({ display: 'flex' })
      rejectDealButton.current && rejectDealButton.current.setNativeProps({ display: 'none' })
    } else if (buttonType === 2) {
      isBackdropPressEnabled.current = false
      countDownContainerRef.current && countDownContainerRef.current.setNativeProps({ display: 'flex' })
      agreeIcmButton.current && agreeIcmButton.current.setNativeProps({ display: 'none' })
      rejectDealButton.current && rejectDealButton.current.setNativeProps({ display: 'flex' })
    }
  }

  const toggleDealAccepted = (dealAccepted) => {
    dealAcceptedState.current = dealAccepted
    glowButtonRef.current && glowButtonRef.current.toggleCheck(dealAccepted)
  }

  const setCountDown = useRef(value => {
    countDownRef.current && countDownRef.current.setNativeProps({ text: `${value}` })
    circularProgressRef.current && circularProgressRef.current.animate(100 * value / totalProgressValue.current, 500)
  }).current

  const updateData = (data) => {
    const { deals, dealAccepted, buttonType, remainingSeconds } = data
    setDealsData(deals)
    setButtonType(buttonType)
    toggleDealAccepted(dealAccepted)
    if (buttonType === 2) {
      if (totalProgressValue.current === 0) {
        totalProgressValue.current = remainingSeconds
      }
      setCountDown(remainingSeconds)
    }
  }

  const show = useRef((data) => {
    updateData(data)
    swipeModalRef.current && swipeModalRef.current.show()
  }).current

  const hide = useRef(() => {
    totalProgressValue.current = 0
    previousDeal.current = null
    swipeModalRef.current && swipeModalRef.current.hide()
    modals.commonMessage.current && modals.commonMessage.current.hide()
  }).current

  const onBackdropPress = useRef(() => {
    isBackdropPressEnabled.current && hide()
  }).current

  const fieldHeader = useRef(() => {
    return (
      <View style={styles.TableHeaderContainer}>
        {tableHeader.map((item, index) => {
          return (
            <View key={`${index}`} style={[styles.FieldCell, index === 1 && styles.DoubleWidth]}>
              <Text style={styles.TitleText}>{item}</Text>
            </View>
          )
        })}
      </View>
    )
  }).current

  const fieldRows = useRef(() => {
    return rowsData.map((row, indexRow) => {
      return (
        <View key={`row-${indexRow}`}>
          <View ref={row.ref} style={styles.FieldContainer}>
            {row.info && row.info.map((cell, index) => {
              return (
                <View key={`cell-${index}`} style={[styles.FieldCell, index === 1 && styles.DoubleWidth]}>
                  {cell.label === 'dealStatus' ? (
                    <>
                      <View ref={cell.check.ref}>
                        <Icon name={'tick'} style={styles.CheckIcon} size={20}/>
                      </View>
                      <View ref={cell.cross.ref}>
                        <Icon name={'header-cross'} style={styles.CrossIcon} size={20}/>
                      </View>
                    </>
                  ) : (
                    cell.label === 'icm' ? (
                      <View style={styles.MovementIconContainer}>
                        <CustomImage ref={cell.iconRef} source={images['image_up_green_icon']} style={styles.MovementIcon} />
                        <TextInput
                          ref={cell.ref}
                          style={styles.RowInfoText}
                          editable={false}
                          underlineColorAndroid={null}
                          defaultValue={'0'}
                        />
                      </View>
                    ) : (
                      <TextInput
                        ref={cell.ref}
                        style={styles.RowInfoText}
                        editable={false}
                        underlineColorAndroid={null}
                        defaultValue={'0'}
                      />
                    )
                  )}
                </View>
              )
            })}
            <Animated.View ref={row.bgRef} style={[styles.AnimatedBg, {
              opacity: highlightTimeline.interpolate({
                inputRange: [0, 0.25, 0.75, 1],
                outputRange: [0, 0.2, 0.2, 0],
                extrapolate: 'clamp',
              })
            }]}/>
          </View>
        </View>
      )
    })
  }).current

  const onInfoPress = () => {
    modals.commonMessage.current && modals.commonMessage.current.show({
      message: translate('tableTourneyMessages.tourneyDealInfo'),
      header: 'Tournament Deal'
    })
  }

  const onAgreeICM = useCallback(() => {
    table.c.agreeDealMaking(!dealAcceptedState.current)
  }, [])

  const onRejectDeal = useCallback(() => {
    table.c.agreeDealMaking(false)
    hide()
  }, [])

  useImperativeHandle(ref, () => ({ show, hide, updateData }))

  return (
    <SwipeModal
      ref={swipeModalRef}
      animationDuration={400}
      onBackdropPress={onBackdropPress}
      showHeader={false}
      inOutAnimation={'fade'}
      modalStyle={styles.Modal}
      animationInDuration={75}
      animationOutDuration={75}
      tag={'PokerModalDealMaking'}
    >
      <View style={styles.Container}>
        <View style={styles.Header}>
          <View style={[styles.HeaderSpace, styles.TimerContainer]}>
            <View ref={countDownContainerRef} style={styles.H30}>
              <CircularProgress
                ref={circularProgressRef}
                rotation={0}
                size={30}
                width={2}
                fill={100}
                prefill={100}
                tintColor={colors.palette.blue06}
                backgroundColor={colors.palette.black}
              />
              <TextInput
                ref={countDownRef}
                style={styles.ProgressNumber}
                textAlignVertical={'center'}
                editable={false}
                defaultValue={'9'}
                underlineColorAndroid={null}
              />
            </View>
          </View>
          <Text style={styles.HeaderText}>Deal Making</Text>
          <View style={styles.HeaderSpace}>
            <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={onInfoPress}>
              <Icon name={'healp'} style={styles.QuestionMark} size={20}/>
            </TouchableOpacity>
          </View>
        </View>
        {fieldHeader()}
        {fieldRows()}
        <View style={styles.ButtonContainer}>
          <View ref={agreeIcmButton} style={styles.RejectButtonContainer}>
            <CheckboxButtonGlow
              ref={glowButtonRef}
              containerStyle={styles.GlowButtonContainer}
              onPress={onAgreeICM}
              title={'Agree ICM Chop Deal'}
              isChecked={true}
              titleStyle={styles.ButtonText}
            />
            <Text style={styles.DealInfoText}>Current ICM payouts as per stack at the starting of the hand</Text>
          </View>
          <View ref={rejectDealButton} style={styles.RejectButtonContainer}>
            <Button
              title={'Reject Deal'}
              buttonStyle={styles.ButtonReject}
              titleStyle={styles.RejectButtonText}
              onPress={onRejectDeal}
            />
            <Text style={styles.DealInfoText}>Deal will be auto accepted unless you reject it</Text>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
}))
