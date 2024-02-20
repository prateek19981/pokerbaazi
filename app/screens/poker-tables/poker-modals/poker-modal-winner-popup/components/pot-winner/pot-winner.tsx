import React, { FunctionComponent, memo, useMemo } from 'react'
import { View } from 'react-native'
import { PotWinnerProps } from './pot-winner.props'
import { CustomImage, CustomLottieView, CustomText } from '@components'
import { styles } from '../../poker-modal-winner-popup.styles'
import { images } from '@utils'
import { HeaderContainer } from '../header-container/header-container'
import { WinnerInfoDetails } from '../winner-info-details/winner-info-details'
import { Lotties } from '@assets'

const PotWinnerComponent: FunctionComponent<PotWinnerProps> = (props) => {
  const { lottieRef, userNickname, avatarImage, activeAvatar, avatarExternalImage, winnerData } = props

  const CustomSubHeader = useMemo(() => {
    return (
      <View style={styles.SubHeader}>
        <CustomText style={styles.SubHeaderText}>
          {winnerData.minWinInBBByGameId}
          <CustomText style={styles.SubHeaderTextBB}>BB+</CustomText>
          {` POT`}
        </CustomText>
      </View>
    )
  }, [winnerData])

  return (
    <>
      <CustomLottieView ref={lottieRef} style={styles.Chip} onAnimationLoaded={() => lottieRef?.current?.play()} source={Lotties.WinnerPopupChip} autoPlay={false} loop={false} />
      <View style={styles.CoinsContainer}>
        <CustomImage style={styles.Coins} source={images.image_winner_coins_left} />
        <CustomImage style={styles.Coins} source={images.image_winner_coins_right} />
      </View>
      <View style={styles.PopupContainer}>
        <HeaderContainer headerText={'You have just won a'} />
        <WinnerInfoDetails
          avatarImage={avatarImage}
          activeAvatar={activeAvatar}
          avatarExternalImage={avatarExternalImage}
          winnerData={winnerData}
          userNickname={userNickname}
          isCustomSubHeaderComponent={true}
          CustomSubHeaderComponent={CustomSubHeader}
        />
        <CustomText style={styles.WinnerInfoText}>You just made it look so easy, what a player!</CustomText>
      </View>
    </>
  )
}

export const PotWinner = memo(PotWinnerComponent)
