import React, { useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomView, CustomText, CustomButton, CustomLottieView } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './payment-status.styles'
import PendingIcon from '../../../assets/pending-icon.svg'
import FailedIcon from '../../../assets/failed-icon.svg'

import SuccessLottie from '../../../../cashier-payment-status/assets/success-lottie.json'
import { AppState, AppStateStatus } from 'react-native'

export const PaymentStatusType = {
  PENDING: 'pending',
  FAILED: 'failed',
  SUCCESS: 'success',
}

interface PaymentStatusProps {
  paymentModeStatus: string
  lastUpdateMode: string
  handelSlide: FunctionType
  setLastAttemptStatusData: FunctionType
}
export const PaymentStatus: React.FunctionComponent<PaymentStatusProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { handelSlide, paymentModeStatus: statusType, lastUpdateMode, setLastAttemptStatusData } = props
  const lottieRef = useRef(null)

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (nextAppState === 'active') {
      lottieRef.current?.play()
    }
  }

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return () => {
      subscription.remove()
    }
  }, [])

  const modeText = lastUpdateMode === 'bank' ? 'Bank account' : 'UPI'
  const renderContent = () => {
    switch (statusType) {
      case PaymentStatusType.PENDING: {
        return (
          <>
            <PendingIcon style={styles.IconStyle} />
            <CustomText style={styles.TitleStyle}>{`${modeText} details under verification`}</CustomText>
            <CustomText style={styles.SubTitleStyle}>
              {`Sit back and relax! Our team is verifying your ${
                lastUpdateMode === 'bank' ? 'bank account' : 'UPI'
              } details and will share the final status update on your registered email ID within 24 working hours.`}
            </CustomText>
          </>
        )
      }
      case PaymentStatusType.FAILED: {
        return (
          <>
            <FailedIcon style={styles.IconStyle} />
            <CustomText style={styles.TitleStyle}>{`${
              lastUpdateMode === 'bank' ? 'Bank' : 'UPI'
            } details rejected due to mismatch`}</CustomText>
            <CustomText style={styles.SubTitleStyle}>
              {`The ${
                lastUpdateMode === 'bank' ? 'bank' : 'UPI'
              } details that you have entered don't match with the details in your KYC. Please recheck the details or retry using an alternative bank account/UPI ID.`}
            </CustomText>
            <CustomView style={styles.ActionView}>
              <CustomButton
                onPress={() => {
                  handelSlide(0)
                  setLastAttemptStatusData({ status: '', mode: '' })
                }}
                title={'BACK'}
                type="solid"
                style={styles.BackButton}
                titleStyle={styles.BackButtonText}
              />
              <CustomButton
                onPress={() => {
                  if (lastUpdateMode === 'bank') {
                    handelSlide(1)
                  } else {
                    handelSlide(2)
                  }
                  setLastAttemptStatusData({ status: '', mode: '' })
                }}
                title={'RETRY'}
                type="solid"
                style={styles.WithdrawButton}
                titleStyle={styles.WithdrawButtonText}
              />
            </CustomView>
          </>
        )
      }
      default: {
        return (
          <>
            <CustomView style={styles.LottieContainer}>
              <CustomLottieView style={styles.LottieView} ref={lottieRef} source={SuccessLottie} autoPlay={true} loop={false} />
            </CustomView>
            <CustomText style={[styles.TitleStyle, styles.TitleMarginStyle]}>{` ${
              lastUpdateMode === 'bank' ? 'Bank' : 'UPI'
            } details verified successfully`}</CustomText>
            <CustomText style={styles.SubTitleStyle}>
              {`Your ${
                lastUpdateMode === 'bank' ? 'bank' : 'UPI'
              } details have been successfully verified. You can proceed with the withdrawal now, enjoy your winnings!`}
            </CustomText>
            <CustomView style={styles.ActionView}>
              <CustomButton
                onPress={() => {
                  handelSlide(4)
                  setLastAttemptStatusData({ status: '', mode: '' })
                }}
                title={'Proceed'}
                type="solid"
                style={styles.WithdrawButton}
                titleStyle={styles.WithdrawButtonText}
              />
            </CustomView>
          </>
        )
      }
    }
  }

  return <CustomView style={styles.PaymentStatus}>{renderContent()}</CustomView>
})
