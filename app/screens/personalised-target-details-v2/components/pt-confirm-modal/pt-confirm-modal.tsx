import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React, { useState } from 'react'
import { makeStyles } from './pt-confirm-modal.styles'
import { useNavigation } from '@react-navigation/native'
import { round } from 'lodash'

interface PtConfirmModalProps {
  onModalHide: FunctionType
  onConfirm: FunctionType
  isVisible: boolean
  oldCoins?: number
  newCoins?: number
  oldHands?: number
  newHands?: number
  modalData: ObjectType
}
export const PtConfirmModal: React.FC<PtConfirmModalProps> = (props: PtConfirmModalProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const [isLoading, setIsLoading] = useState(false)

  const { onModalHide, onConfirm, isVisible, modalData } = props

  const { milestoneData, targetDetails } = modalData || {}

  const { hands = 0, coins = 0 } = milestoneData || {}
  const {
    totalCoinsEarned,
    totalCoinsConsumed,
    totalHandsPlayed,
    totalHandsConsumed
  } = targetDetails || {}

  const totalCoinsAvailable = round(+(totalCoinsEarned - totalCoinsConsumed), 2)
  const totalHandsAvailable = totalHandsPlayed - totalHandsConsumed

  const onPressConfirm = async () => {
    setIsLoading(true)
    await onConfirm(milestoneData)
    setIsLoading(false)
  }

  return (
    <SwipeModal
      tag={'ClaimDialog'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.Container}>
        <CustomView style={styles.HeadingContainer}>
          <CustomImage source={getImage('warning')} style={styles.WarningImage} />
          <CustomText style={styles.Heading}>{'Confirm Deductions'}</CustomText>
        </CustomView>
        <CustomText style={styles.InfoText}>
          {'Please confirm the deduction of Coins and Hands balance to proceed'}
        </CustomText>
        {coins > 0 && <CustomView style={styles.LimitChange}>
          <CustomText style={styles.LimitChangeTitle}>Coins</CustomText>
          <CustomView style={styles.LimitChangeRow}>
            <CustomView style={styles.FlexRow}>
              <CustomImage source={getImage('coin_balance')} style={styles.Coin} />
              <CustomText style={styles.OldLimitText}>{totalCoinsAvailable}</CustomText>
            </CustomView>
            <CustomImage style={styles.LimitArrowIcon} source={getImage('limit_change_arrow')} resizeMode={'contain'} />
            <CustomView style={styles.FlexRow}>
              <CustomImage source={getImage('coin_balance')} style={styles.Coin} />
              <CustomText style={styles.NewLimitText}>{round(+(totalCoinsAvailable - coins), 2)}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.LimitChangeRow}>
            <CustomText style={styles.LimitChangeSubTitle}>Current Balance</CustomText>
            <CustomText style={styles.LimitChangeSubTitle}>After Deduction</CustomText>
          </CustomView>
        </CustomView>}
        {hands > 0 && <CustomView style={styles.LimitChange}>
          <CustomText style={styles.LimitChangeTitle}>Hands</CustomText>
          <CustomView style={styles.LimitChangeRow}>
            <CustomView style={styles.FlexRow}>
              <CustomImage source={getImage('image_hands_icon')} style={styles.Hand} resizeMode={'stretch'} />
              <CustomText style={styles.OldLimitText}>{totalHandsAvailable}</CustomText>
            </CustomView>
            <CustomImage style={styles.LimitArrowIcon} source={getImage('limit_change_arrow')} resizeMode={'contain'} />
            <CustomView style={styles.FlexRow}>
              <CustomImage source={getImage('image_hands_icon')} style={styles.Hand} resizeMode={'stretch'} />
              <CustomText style={styles.NewLimitText}>{totalHandsAvailable - hands}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.LimitChangeRow}>
            <CustomText style={styles.LimitChangeSubTitle}>Current Balance</CustomText>
            <CustomText style={styles.LimitChangeSubTitle}>After Deduction</CustomText>
          </CustomView>
        </CustomView>}
        <CustomView style={styles.FlexRow}>
          <CustomButton
            onPress={onModalHide}
            title={'Cancel'}
            type="solid"
            style={styles.CancelButton}
            titleStyle={styles.CancelButtonText}
          />
          <CustomButton
            onPress={onPressConfirm}
            title={'Confirm'}
            type="solid"
            style={styles.ConfirmButton}
            titleStyle={styles.ConfirmButtonText}
            isLoading={isLoading}
          />
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
}
