import { TransactionStatus, TransactionType, TransactionsConfig, getTransactionDetailIconType } from '@constants'
import { useTheme } from '@theme'
import React, { useCallback, useEffect } from 'react'
import { makeStyles } from './withdraw-reverted-animation.styles'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { CashierTransactionListItem, CustomImage, CustomText, CustomView } from '@components'
import { getImage } from '@assets'
import { BlurView } from '@react-native-community/blur'
import { Device } from '@utils'
import { TransactionIconConfig } from '../transaction-list-item'
import { WithdrawListItemFooter } from '../withdraw-list-item-footer'

interface RevertedAnimationProps {
  showWithdrawRevertedAnimation: boolean
  cashierTransactionListItemData: ObjectType
  transaction
  transactionType: TransactionType
  feeType: string
  status: string
  setShowWithdrawRevertedAnimationId: FunctionType
  isNewWithdrawApi: boolean
}

const REVERTED_ANIMATION_TIME = 500

export const WithdrawRevertedAnimation = React.memo((props: RevertedAnimationProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const {
    showWithdrawRevertedAnimation,
    cashierTransactionListItemData,
    transaction,
    transactionType,
    feeType,
    status,
    setShowWithdrawRevertedAnimationId,
    isNewWithdrawApi = false
  } = props

  const blurBackgroundOpacity = useSharedValue(0, true)
  const revertedImageScale = useSharedValue(0, true)
  const revertedItemopacity = useSharedValue(0, true)

  const blurBackgroundAnimatedStyle = useAnimatedStyle(() => ({
    opacity: blurBackgroundOpacity.value
  }))

  const revertedImageAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: revertedImageScale.value }]
  }))

  const revertedItemAnimatedStyle = useAnimatedStyle(() => ({
    opacity: revertedItemopacity.value
  }))

  const changeRevertedItemOpacity = useCallback(() => {
    'worklet'
    revertedItemopacity.value = 0
    revertedItemopacity.value = withTiming(1, { duration: REVERTED_ANIMATION_TIME })
  }, [])

  const changeRevertedImageScale = useCallback(() => {
    'worklet'
    revertedImageScale.value = 0
    revertedImageScale.value = withTiming(1, { duration: REVERTED_ANIMATION_TIME }, changeRevertedItemOpacity)
  }, [])

  const changeBlurBackgroundOpacity = useCallback(() => {
    'worklet'
    blurBackgroundOpacity.value = 0
    blurBackgroundOpacity.value = withTiming(1, { duration: REVERTED_ANIMATION_TIME }, changeRevertedImageScale)
  }, [])

  useEffect(() => {
    if (showWithdrawRevertedAnimation) {
      changeBlurBackgroundOpacity()
    }
    setTimeout(() => {
      setShowWithdrawRevertedAnimationId('')
    }, REVERTED_ANIMATION_TIME * 20)
  }, [])

  const ImageComponent = showWithdrawRevertedAnimation ? Animated.Image : CustomImage
  const BlurComponent = showWithdrawRevertedAnimation ? Animated.View : CustomView

  return (
    <>
      <CustomView>
        <CustomView>
          <CashierTransactionListItem
            title={'Withdraw Inprogress'}
            transactionTime={cashierTransactionListItemData.time}
            amountText={cashierTransactionListItemData.amountText}
            CustomIcon={TransactionIconConfig[transaction.subTypeKey]?.[getTransactionDetailIconType(TransactionStatus.PENDING)]}
            amountType={TransactionsConfig[transactionType].amountType}
          />
          <WithdrawListItemFooter
            transaction={transaction}
            feeType={feeType}
            status={status}
            setIsStandardTimer={() => {}}
            refreshTransactionListWithoutLoading={() => {}}
            isNewWithdrawApi={isNewWithdrawApi}
          />
          <BlurComponent style={[styles.BlurBackground, showWithdrawRevertedAnimation && blurBackgroundAnimatedStyle]}>
            {Device.isIOS ? (
              <BlurView style={styles.BlurView} blurAmount={2} blurType={'light'} />
            ) : (
              <CustomView style={styles.RevertedNormalView} />
            )}
          </BlurComponent>
          <CustomView style={styles.RevertedIconContainer}>
            <ImageComponent
              source={getImage('reverted_image')}
              style={[styles.RevertedImage, showWithdrawRevertedAnimation && revertedImageAnimatedStyle]}
            />
          </CustomView>
        </CustomView>
        <BlurComponent style={showWithdrawRevertedAnimation && revertedItemAnimatedStyle}>
          <CashierTransactionListItem
            title={cashierTransactionListItemData.title}
            transactionTime={cashierTransactionListItemData.time}
            amountText={cashierTransactionListItemData.amountText}
            amountSubText={cashierTransactionListItemData.amountSubText}
            CustomIcon={TransactionIconConfig[transaction.subTypeKey]?.[getTransactionDetailIconType(status)]}
            containerStyle={styles.WithdrawRevertedGap}
            amountType={''}
          />
        </BlurComponent>
        <Animated.View style={[styles.WithdrawFeeRefundContainer, showWithdrawRevertedAnimation && revertedItemAnimatedStyle]}>
          <CustomText
            style={styles.WithdrawRefundText}
          >{`This withdrawal was reverted by you on ${cashierTransactionListItemData.time}.`}</CustomText>
        </Animated.View>
      </CustomView>
    </>
  )
})
