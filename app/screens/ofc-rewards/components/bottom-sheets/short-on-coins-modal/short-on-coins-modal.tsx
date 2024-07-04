import React from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomButton, CustomView, SwipeModal, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './short-on-coins-modal.styles'
import { getImage } from '@assets'
import { OfcRewardShimmer } from '../../ofc-reward-shimmer/ofc-reward-shimmer'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

interface ShortOnCoinsModalProps {
  isVisible: boolean
  onModalHide: FunctionType
  playNowAction: FunctionType
}
export const ShortOnCoinsModal: React.FunctionComponent<ShortOnCoinsModalProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, playNowAction } = props
  const store = useStores()
  return (
    <SwipeModal
      tag={'NewUserDialog'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      onModalClosing={onModalHide}
      showHeader={false}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.MainContainer}>
        <CustomView style={styles.HeaderContainer}>
          <CustomView style={styles.Dragger}></CustomView>
        </CustomView>
        <CustomView style={styles.ContentContainer}>
          <CustomView style={styles.TextContainer}>
            <CustomText style={[styles.ContentTextStyle, styles.ContentTextOrange]}>{'Short on Coins?'}</CustomText>
            <CustomText style={styles.ContentTextStyle}>{'Play now and earn more'}</CustomText>
          </CustomView>
          <CustomView style={styles.ImageContainer}>
            <CustomView style={styles.Circle}/>
            <CustomImage source={getImage('pineapple')} style={styles.Icon} />
          </CustomView>
        </CustomView>

        <CustomView style={styles.ButtonWrapper}>
          <CustomButton
            title={'Cancel'}
            containerStyle={styles.ButtonLeftContainer}
            titleStyle={styles.ButtonLeftTitle}
            onPress={() => {
              trackEventCleverTap(TRACK_EVENTS.OFCM_LOCKED_BS_BUTTON_CLICKED, store.AuthStore, {
                button: 'close',
              })
              onModalHide()
            }}
          />
          <CustomTouchableOpacity style={styles.ButtonRightContainer} onPress={() => {
            trackEventCleverTap(TRACK_EVENTS.OFCM_LOCKED_BS_BUTTON_CLICKED, store.AuthStore, {
              button: 'play_now',
            })
            playNowAction()
          }}>
            <CustomText style={styles.ButtonRightTitle}>{'Play Now'}</CustomText>
            <OfcRewardShimmer />
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
