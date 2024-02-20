import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'
import { HandStrengthWinnerProps } from './hand-strength-winner.props'
import { CustomLottieView, CustomText } from '@components'
import { styles } from '../../poker-modal-winner-popup.styles'
import { HeaderContainer } from '../header-container/header-container'
import { WinnerInfoDetails } from '../winner-info-details/winner-info-details'
import { Lotties } from '@assets'

const HandStrengthWinnerComponent: FunctionComponent<HandStrengthWinnerProps> = (props) => {
  const { lottieRef, userNickname, avatarImage, winnerData, activeAvatar, avatarExternalImage } = props

  return (
    <>
      <CustomLottieView ref={lottieRef} style={styles.Trophy} onAnimationLoaded={() => lottieRef?.current?.play()} source={Lotties.WinnerPopupTrophy} autoPlay={false} loop={false} />
      <View style={styles.PopupContainer}>
        <HeaderContainer headerText={'You have just hit a'} />
        <WinnerInfoDetails
          avatarImage={avatarImage}
          activeAvatar={activeAvatar}
          avatarExternalImage={avatarExternalImage}
          winnerData={winnerData}
          userNickname={userNickname}
          subHeaderText1={winnerData.handStrength}
          subHeaderText2={''}
        />
        <CustomText style={[styles.WinnerInfoText, styles.WinnerInfoTextBold]}>{winnerData.message}</CustomText>
      </View>
    </>
  )
}

export const HandStrengthWinner = memo(HandStrengthWinnerComponent)
