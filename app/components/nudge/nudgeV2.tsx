import React, { ReactElement, useEffect, useRef, useState } from 'react'
import { Animated, TextStyle, View } from 'react-native'

import { useTheme } from '@theme'
import { DATE_FORMAT, TIME_HANDS, addWithDate, formatDate, transformDateTime } from '@utils'

import { CustomFastText, CustomShadowedView, CustomTouchableOpacity } from '../custom-native-components'
import RightArrow from './assets/chevron-right.svg'
import Cross from './assets/cross.svg'
import DateContainer from './assets/date-container.svg'

import TimerContainer from './assets/timer-container.svg'
import { makeStyles } from './nudgeV2.style'

import { TransactionType, WithdrawalType } from '@constants'
import { CustomShimmerPlaceholder } from '../custom-shimmer-placeholder'

interface NudgeProps {
  carousalVisible?: boolean
  title: string
  actionText: string
  containerStyle?: any
  showLoader?: boolean
  onContainerPress?: () => void
  onClose?: () => void
  pendingTransaction?: any
  LeftIconComponent?: () => ReactElement
  showDetailArrow?: boolean
  transactionTimeout?: boolean
  processedDate?: string
  description?: string
  txnNudge?: boolean
  ActionComponent?: () => ReactElement
  showActionItem?: boolean
  showDismissIcon?: boolean
  onActionItemPress?: () => void
  actionTextStyle?: TextStyle
}

const NudgeTimerPlaceholder = ({ styles }) => {
  return <CustomShimmerPlaceholder style={styles.NudgeTimerPlaceholder} />
}

const NudgeLoader = ({ styles }) => {
  return (
    <View style={[styles.NudgeWrapper, styles.NudgeWrapperPlaceholder]}>
      <View style={styles.NudgeWrapperPlaceholder}>
        <View style={styles.CenteredRow}>
          <CustomShimmerPlaceholder style={styles.NudgeImage} />
        </View>
        <View style={styles.NudgeTextContainerPlaceholder}>
          <CustomShimmerPlaceholder style={styles.NudgeTitlePlaceholder} />
          <CustomShimmerPlaceholder style={styles.NudgeDescPlaceholder} />
        </View>
      </View>
      <NudgeTimerPlaceholder styles={styles} />
    </View>
  )
}

export const NudgeV2: React.FunctionComponent<NudgeProps> = (props) => {
  const {
    carousalVisible = false,
    title,
    actionText,
    containerStyle,
    showLoader,
    onContainerPress,
    onClose,
    pendingTransaction,
    LeftIconComponent,
    showDetailArrow = false,
    transactionTimeout,
    processedDate,
    description,
    txnNudge = false,
    ActionComponent,
    showDismissIcon = true,
    showActionItem = false,
    onActionItemPress,
    actionTextStyle,
  } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(carousalVisible, colors, isDark, pendingTransaction?.processType === WithdrawalType.INSTANT)
  const date = pendingTransaction?.createdDate
  const transactionDate = transformDateTime(date, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.Do_MMM)
  const transactionTime = transformDateTime(date, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.hh_mm_A)
  const transactionDateAndTime = `${transactionDate} ${transactionTime}`

  const [initiateAnimation, setInitiateAnimation] = useState(false)
  const translateYAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    if (initiateAnimation) {
      if (carousalVisible) {
        onClose()
      }
      Animated.timing(translateYAnim, {
        toValue: -400,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        translateYAnim.setValue(0)
        setInitiateAnimation(false)
        if (!carousalVisible) {
          onClose()
        }
      })
    }
  }, [initiateAnimation])

  return (
    <Animated.View style={[styles.ParentContainer, { transform: [{ translateX: translateYAnim }] }]}>
      <CustomShadowedView style={styles.ShadowStyle}>
        <CustomTouchableOpacity style={[styles.NudgeContainer, containerStyle]} onPress={onContainerPress} activeOpacity={1}>
          {showLoader ? (
            <NudgeLoader styles={styles} />
          ) : (
            <View style={styles.NudgeWrapper}>
              {txnNudge &&
                ((pendingTransaction?.transactionType === TransactionType.DEPOSIT ||
                  pendingTransaction?.processType === WithdrawalType.INSTANT) &&
                actionText !== '' ? (
                  <TimerContainer style={styles.TimerContainer} />
                    ) : pendingTransaction?.transactionType === TransactionType.WITHDRAWALS &&
                  pendingTransaction?.processType === WithdrawalType.NORMAL &&
                  !transactionTimeout ? (
                  <DateContainer style={styles.TimerContainer} />
                        ) : null)}

              {txnNudge &&
                ((pendingTransaction?.transactionType === TransactionType.DEPOSIT ||
                  pendingTransaction?.processType === WithdrawalType.INSTANT) &&
                actionText !== '' ? (
                  <TimerContainer style={styles.TimerContainer} />
                    ) : pendingTransaction?.transactionType === TransactionType.WITHDRAWALS &&
                  pendingTransaction?.processType === WithdrawalType.NORMAL &&
                  !transactionTimeout ? (
                  <DateContainer style={styles.TimerContainer} />
                        ) : null)}

              {txnNudge && (
                <CustomFastText style={styles.TimerTextStyle}>
                  {pendingTransaction?.transactionType === TransactionType.DEPOSIT ||
                  pendingTransaction?.processType === WithdrawalType.INSTANT
                    ? actionText
                    : !transactionTimeout
                        ? 'Processed by ' +
                      formatDate(pendingTransaction?.feeRefundTime, DATE_FORMAT.Do_MMM) +
                      ', ' +
                      formatDate(pendingTransaction?.feeRefundTime, DATE_FORMAT.hh_mm_A)
                        : ''}
                </CustomFastText>
              )}
              {LeftIconComponent && <LeftIconComponent />}

              <View style={styles.NudgeTextContainer}>
                <View style={styles.rowStyle}>
                  <CustomFastText style={styles.PaymentNudgeTitle}>{title}</CustomFastText>
                  {showDetailArrow && <RightArrow />}
                </View>
                {description && <CustomFastText style={styles.PaymentNudgeDesc}>{description}</CustomFastText>}
              </View>
              <View style={styles.CenteredRow}>
                {ActionComponent ? (
                  <ActionComponent />
                ) : showActionItem && !!actionText ? (
                  <CustomTouchableOpacity style={styles.ActionButtonContainer} onPress={onActionItemPress} disabled={!onActionItemPress}>
                    <CustomFastText style={[styles.ActionButtonText, actionTextStyle]}>{actionText}</CustomFastText>
                  </CustomTouchableOpacity>
                ) : null}
                {txnNudge && (
                  <CustomFastText
                    style={[
                      styles.PaymentAmount,
                      pendingTransaction?.transactionType === TransactionType.DEPOSIT ? styles.GreenAmount : {},
                    ]}
                  >
                    {'\u20B9'}
                    {Number(pendingTransaction?.amount)}
                  </CustomFastText>
                )}

                {showDismissIcon && (
                  <CustomTouchableOpacity
                    style={styles.CloseIcon}
                    onPress={() => {
                      setInitiateAnimation(true)
                    }}
                    disabled={!onClose}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Cross />
                  </CustomTouchableOpacity>
                )}
              </View>
            </View>
          )}
        </CustomTouchableOpacity>
      </CustomShadowedView>
    </Animated.View>
  )
}
