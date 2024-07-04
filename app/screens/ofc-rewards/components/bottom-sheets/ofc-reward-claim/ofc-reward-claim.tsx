import { observer } from 'mobx-react-lite'
import React from 'react'

import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomLinearGradient, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './ofc-reward-claim.styles'

interface OfcRewardClaimDialogProps {
  isVisible: boolean
  onModalHide: FunctionType
  playMoreAction: FunctionType
  redeemAction: FunctionType
  initialStage: boolean
  detailMsg: string
  amount: number
}
export const OfcRewardClaimDialog: React.FunctionComponent<OfcRewardClaimDialogProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, playMoreAction, redeemAction, amount, initialStage, detailMsg } = props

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
      <CustomView style={styles.MainContainer}>
        <CustomView style={initialStage ? [styles.HeaderContainer, styles.BgColorGray] : [styles.HeaderContainer]}>
          <CustomView style={styles.Dragger}></CustomView>
          {initialStage && (
            <CustomView style={styles.InfoHeadingTextContainer}>
              <CustomText style={styles.InfoHeadingText}>{'Are you sure you want to redeem coins?'}</CustomText>
            </CustomView>
          )}
        </CustomView>
        {initialStage && (
          <CustomLinearGradient colors={[colors.palette.green195, colors.palette.green195]} style={styles.HeadingNoteContainer}>
            <CustomText style={styles.HeadingNoteText}>{detailMsg}</CustomText>
          </CustomLinearGradient>
        )}

        <CustomView style={initialStage ? styles.ContentContainer : [styles.ContentContainer, styles.MorePaddingTop]}>
          <CustomView style={styles.ImageContainer}>
            <CustomImage source={getImage('image_double_rupee')} style={styles.Icon} />
          </CustomView>
          <CustomView style={styles.TextContainer}>
          <CustomText style={styles.AmountText}>{'₹' + amount}</CustomText>

            <CustomText style={styles.ClaimableText}>{'Redeemable Cashback'}</CustomText>
          </CustomView>
        </CustomView>
        <CustomView style={styles.NoteContainer}>
          <CustomView style={initialStage ? [styles.NoteTextContainer1] : styles.NoteTextContainer2 }>
            <CustomText style={[styles.Bold, styles.NoteText]}>{'Note'}</CustomText>
            <CustomText style={styles.NoteText}>{': Once redeemed, your coin balance will reset to '}</CustomText>
            <CustomText style={[styles.Bold, styles.NoteText]}>{'0'}</CustomText>
          </CustomView>
        </CustomView>
        {!initialStage && (
          <CustomView style={styles.ButtonWrapper}>
            <CustomButton
              title={'Play More'}
              containerStyle={[styles.ButtonLeftContainer, styles.LightBg]}
              titleStyle={[styles.ButtonLeftTitle, styles.DarkText]}
              onPress={playMoreAction}
            />
            <CustomButton
              title={'Redeem'}
              containerStyle={[styles.ButtonRightContainer, styles.DarkBg]}
              titleStyle={[styles.ButtonRightTitle, styles.LightText]}
              onPress={redeemAction}
            />
          </CustomView>
        )}

        {initialStage && (
          <CustomView style={styles.ButtonWrapper}>
            <CustomButton
              title={'Earn More'}
              containerStyle={[styles.ButtonLeftContainer, styles.DarkBg]}
              titleStyle={[styles.ButtonLeftTitle, styles.LightText]}
              onPress={playMoreAction}
            />
            <CustomButton
              title={'Redeem Anyway'}
              containerStyle={[styles.ButtonRightContainer, styles.LightBg]}
              titleStyle={[styles.ButtonRightTitle, styles.DarkText]}
              onPress={redeemAction}
            />
          </CustomView>
        )}
      </CustomView>
    </SwipeModal>
  )
})
