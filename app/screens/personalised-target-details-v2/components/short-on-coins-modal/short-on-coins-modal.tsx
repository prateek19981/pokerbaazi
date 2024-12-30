import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'

import { CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView, PtShimmer, SwipeModal } from '@components'
import { useTheme } from '@theme'

import { getImage } from '@assets'
import { PT_MODAL_TYPES } from '@constants'
import { StoreRef } from '@models'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { makeStyles } from './short-on-coins-modal.styles'

interface ShortOnCoinsModalProps {
  ptModalType: PT_MODAL_TYPES
  onModalHide: FunctionType
  playNowAction: FunctionType
}
export const ShortOnCoinsModal: React.FunctionComponent<ShortOnCoinsModalProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { ptModalType, onModalHide, playNowAction } = props

  const [ isVisible, setIsVisible ] = useState(false)

  const isShortOnCoins = ptModalType === PT_MODAL_TYPES.SHORT_ON_COINS

  useEffect(() => {
    if (isShortOnCoins || ptModalType === PT_MODAL_TYPES.SHORT_ON_HANDS) {
      setIsVisible(true)
    } else {
      setTimeout(() => {
        setIsVisible(false)
      }, 250)
    }
  }, [ptModalType])

  const startPlayingAction = () => {
    playNowAction()
    trackEventCleverTap(TRACK_EVENTS.PT_SHORT_ON_COINS_CLICKED, StoreRef.store?.AuthStore, {
      state: ptModalType,
      action: 'play_now'
    })
  }

  if (!isVisible) {
    return null
  }

  return (
    <SwipeModal
      tag={'PtShortOnCoinsModal'}
      isVisible={isShortOnCoins || ptModalType === PT_MODAL_TYPES.SHORT_ON_HANDS}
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
          <CustomView style={styles.Dragger} />
        </CustomView>
        <CustomView style={styles.ContentContainer}>
          <CustomView style={styles.TextContainer}>
            <CustomText style={styles.ContentTextOrange}>{isShortOnCoins ? 'Low on Coin Balance?' : 'Short on Hands Played?'}</CustomText>
            <CustomText style={styles.ContentTextStyle}>{isShortOnCoins ? 'Play Cash Games, Eain Coins!' : 'Hit the Cash Tables, make every hand count!'}</CustomText>
          </CustomView>
          <CustomView style={styles.ImageContainer}>
            {isShortOnCoins
              ? <CustomImage style={styles.Icon} source={getImage('image_pt_arrow_icon')} resizeMode={'contain'} />
              : <CustomImage style={styles.HandsIcon} source={getImage('image_hands_icon')} resizeMode={'contain'} />
            }
          </CustomView>
        </CustomView>

        <CustomView style={styles.ButtonWrapper}>
          <CustomButton
            title={'Cancel'}
            containerStyle={styles.ButtonLeftContainer}
            titleStyle={styles.ButtonLeftTitle}
            onPress={() => {
              onModalHide()
              trackEventCleverTap(TRACK_EVENTS.PT_SHORT_ON_COINS_CLICKED, StoreRef.store?.AuthStore, {
                state: ptModalType,
                action: 'cancel'
              })
            }}
          />
          <CustomTouchableOpacity style={styles.ButtonRightContainer} onPress={startPlayingAction}>
            <CustomText style={styles.ButtonRightTitle}>{'Play Now'}</CustomText>
            <PtShimmer count={2} animationWidth={Device.screenWidth / 2 + 60} duration={1000} />
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
