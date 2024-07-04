import { observer } from 'mobx-react-lite'
import React from 'react'

import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'

import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { makeStyles } from './ofc-reward-eligible-games.styles'
import { useStores } from '@models'

interface OfcRewardEligibleGamesDialogProps {
  isVisible: boolean
  onModalHide: FunctionType
  goToOfcLobbyAction: FunctionType
  eligiblePoints: Array<number>
  ofcPromotionCategory: string
}

export const OfcRewardEligibleGamesDialog: React.FunctionComponent<OfcRewardEligibleGamesDialogProps> = observer((props) => {
  const { colors } = useTheme()
  const store = useStores()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, goToOfcLobbyAction, eligiblePoints, ofcPromotionCategory } = props
  return (
    <SwipeModal
      tag={'EligibleGamesDialog'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.InfoModalContainer}
      onModalClosing={onModalHide}
      enableSwipe={true}
    >
      <CustomView style={styles.MainContainer}>
        <CustomView style={styles.HeaderContainer}>
          <CustomView style={styles.Dragger}></CustomView>
        </CustomView>
        <CustomView style={styles.ContentContainer}>
          <CustomView style={styles.TextContainer}>
            <CustomText style={styles.ContentMainTextStyle}>{'Eligible Stakes'}</CustomText>
            <CustomView style={styles.SubContentContainer}>
              <CustomImage source={getImage('blinds_icon')} style={styles.BlindIcon} />
              <CustomText style={styles.TextPoints}>{'Points'}</CustomText>
              <CustomText style={styles.TextTypes}>{' - ' + eligiblePoints}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.ImageContainer}>
            <CustomImage source={getImage('image_emoji_thumbsup')} style={styles.Icon} />
          </CustomView>
        </CustomView>

        <CustomView style={styles.ButtonWrapper}>
          <CustomButton
            title={'Close'}
            containerStyle={styles.ButtonLeftContainer}
            titleStyle={styles.ButtonLeftTitle}
            onPress={() => {
              trackEventCleverTap(TRACK_EVENTS.OFCM_ELIGIBLESTAKES_BS_CLICKED, store.AuthStore, {
                stack_category: ofcPromotionCategory,
                button: 'close',
              })
              onModalHide()
            }}
          />
          <CustomButton
            title={'Go To OFP Lobby'}
            containerStyle={styles.ButtonRightContainer}
            titleStyle={styles.ButtonRightTitle}
            onPress={() => {
              trackEventCleverTap(TRACK_EVENTS.OFCM_ELIGIBLESTAKES_BS_CLICKED, store.AuthStore, {
                stack_category: ofcPromotionCategory,
                button: 'ofc_lobby',
              })
              goToOfcLobbyAction()
            }}
          />
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
