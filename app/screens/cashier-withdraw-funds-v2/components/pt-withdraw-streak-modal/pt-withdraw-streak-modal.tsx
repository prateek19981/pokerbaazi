import { getImage } from '@assets'
import { CustomButton, CustomHorizontalList, CustomImage, CustomText, CustomView, PTActiveTargetItem, SwipeModal } from '@components'
import { StoreRef } from '@models'
import { useTheme } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React from 'react'
import { makeStyles } from './pt-withdraw-streak-modal.styles'

interface PtConfirmModalProps {
  isVisible: boolean
  onModalHide: FunctionType
  onConfirm: FunctionType
  activeTargets: Array<PtActiveTargetItemType>
}
export const PtWithdrawStreakModal: React.FC<PtConfirmModalProps> = (props: PtConfirmModalProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const {isVisible, onModalHide, onConfirm, activeTargets = [] } = props

  const onClickCancel = (): void => {
    onModalHide()
    trackEventCleverTap(TRACK_EVENTS.PT_WITHDRAW_STREAK_BREAK_POPUP_CLICKED, StoreRef.store?.AuthStore, {
      action_button: 'cancel'
    })
  }

  const renderItem = ({ item }) => (
    <PTActiveTargetItem targetData={item} containerStyle={styles.CarouselItemContainer} />
  )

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
          <CustomImage source={getImage('image_target_illustration')} style={styles.ArrowIcon} />
          <CustomText style={styles.Heading}>{'ALERT: MISSIONS IN PLAY!'}</CustomText>
        </CustomView>
        <CustomText style={styles.InfoText}>
          {'Upon a successful withdrawal, any progress made will be reset, as there are specific missions tied to maintaining a no-withdrawal streak. Be sure to check and claim your rewards before proceeding.'}
        </CustomText>
        <CustomHorizontalList
          data={activeTargets}
          renderItem={renderItem}
          containerStyle={styles.FeaturedCarouselContainer}
          contentContainerStyle={activeTargets?.length > 1 && styles.FeaturedOffersContainer}
          showIndicator={activeTargets?.length > 1}
          keyExtractor={(item, index) => (item?.targetId || index)}
          style={Device.isIOS && styles.OverflowVisible}
        />
        <CustomView style={styles.ButtonContainer}>
          <CustomButton
            onPress={onClickCancel}
            title={'Cancel'}
            type="solid"
            style={styles.CancelButton}
            titleStyle={styles.CancelButtonText}
          />
          <CustomButton
            onPress={onConfirm}
            title={'Withdraw'}
            type="solid"
            style={styles.ConfirmButton}
            titleStyle={styles.ConfirmButtonText}
          />
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
}
