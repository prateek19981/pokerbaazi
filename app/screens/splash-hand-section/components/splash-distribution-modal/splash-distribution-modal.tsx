import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { images } from '@utils'
import React, { useRef, forwardRef, useState, useImperativeHandle, Ref } from 'react'
import { CustomImage, CustomText, CustomView, IconAvatar } from '@components'
import { useTheme } from '@theme'
import { getAvatarIcon } from '@assets'
import { SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { Winner } from '../splash-list-item/splash-list-item'

import { makeStyles } from './splash-distribution-modal.styles'

export interface SplashDistributionProps {
  splashSharedAmount: number
  splashSharedUsers: number
  winners: Winner[]
}

export interface SplashDistributionModalRef {
  show: (data: SplashDistributionProps) => void
  hide: () => void
}

export const SplashDistributionModal = forwardRef((_, ref: Ref<SplashDistributionModalRef>) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const modalRef = useRef<SwipeModalRef>(null)
  const [winnersData, setWinnersData] = useState<SplashDistributionProps | null>(null)

  const hide = useRef(() => {
    modalRef.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    setWinnersData(null)
  }).current

  useImperativeHandle(ref, () => ({ show: setWinnersData, hide }))

  if (!winnersData?.winners?.length) {
    return null
  }

  return (
    <SwipeModal
      tag={'SplashDistributionModal'}
      ref={modalRef}
      isVisible={true}
      showHeader={false}
      enableSwipe={true}
      slideDirection={'bottom'}
      onBackdropPress={hide}
      onModalHide={onModalHide}
      containerStyle={styles.Modal}
    >
      <CustomView style={styles.HeaderContainer}>
        <CustomView style={styles.TitleContainer}>
          <CustomText style={styles.TitleText}>Splash Distribution</CustomText>
        </CustomView>
      </CustomView>
      <CustomView style={styles.Container}>
        {winnersData.winners?.map((item, index) => (
          <CustomView key={index}>
            <CustomView style={styles.UserInfoContainer}>
              <CustomView style={styles.UserNameIconContainer}>
                <CustomView style={styles.UserIconContainer}>
                  <IconAvatar
                    icon={getAvatarIcon(parseInt(item?.avatarImg))}
                    showRing={true}
                    style={styles.AvatarIcon}
                    activeAvatar={item?.activeAvatar}
                    avatarExternalImage={item?.avatarExternalImage}
                  />
                </CustomView>
                <CustomView style={styles.UserNameContainer}>
                  <CustomText style={styles.UserNameText} numberOfLines={1} ellipsizeMode="tail">
                    {item?.username}
                  </CustomText>
                </CustomView>
              </CustomView>
              <CustomView style={styles.SplashAmountContainer}>
                <CustomImage source={images.image_games_tournament_entry} style={styles.RupeeCoinImage} />
                <CustomText style={styles.SplashAmountText} numberOfLines={1}>
                  {`₹${convertNumberToCommasKLC(item?.splashContestedAmount || 0, false, true, true)}`}
                </CustomText>
              </CustomView>
            </CustomView>
            {index < winnersData.winners?.length - 1 && <CustomView style={styles.LineBreakContainer} />}
          </CustomView>
        ))}
        {winnersData.splashSharedAmount && winnersData.splashSharedUsers
          ? (
            <CustomView style= {styles.SplashSharedContainer}>
              <CustomImage source={images.image_games_tournament_entry} style={styles.RupeeCoinImage} />
              <CustomText style={styles.SplashSharedInfo}><CustomText style={styles.SplashSharedAmount}>{`₹${convertNumberToCommasKLC(winnersData.splashSharedAmount || 0, false, true, true)}`} </CustomText>divided among {winnersData?.splashSharedUsers} users</CustomText>
            </CustomView>
          )
          : null}

      </CustomView>
    </SwipeModal>
  )
})
