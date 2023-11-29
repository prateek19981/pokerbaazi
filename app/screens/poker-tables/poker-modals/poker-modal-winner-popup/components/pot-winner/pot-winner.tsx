import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'
import { PotWinnerProps } from './pot-winner.props'
import { CustomImage, CustomLottieView, CustomText } from '@components'
import { styles } from '../../poker-modal-winner-popup.styles'
import { images } from '@utils'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import Chip from '../../assets/chip.json'
import { HeaderContainer } from '../header-container/header-container'
import { WinnerInfoDetails } from '../winner-info-details/winner-info-details'

const PotWinnerComponent: FunctionComponent<PotWinnerProps> = (props) => {
  const { lottieRef, userNickname, avatarImage, winnerData } = props
  const subHeaderText1 = PokerGameUtils.getFormattedGameBalance(winnerData.potAmount, Number(winnerData.bigBlind), true, true)?.split('BB')?.[0]

  return (
    <>
      <CustomLottieView ref={lottieRef} style={styles.Chip} source={Chip} autoPlay={false} loop={false} />
      <View style={styles.CoinsContainer}>
        <CustomImage style={styles.Coins} source={images.image_winner_coins_left} />
        <CustomImage style={styles.Coins} source={images.image_winner_coins_right} />
      </View>
      <View style={styles.PopupContainer}>
        <HeaderContainer headerText={'You have just won a pot of'} />
        <WinnerInfoDetails
          avatarImage={avatarImage}
          winnerData={winnerData}
          userNickname={userNickname}
          subHeaderText1={subHeaderText1}
          subHeaderText2={'BB'}
        />
        <CustomText style={styles.WinnerInfoText}>That's a lot of money for one hand<CustomText style={styles.WinnerInfoTextBold}>{`\nKeep it up!`}</CustomText></CustomText>
      </View>
    </>
  )
}

export const PotWinner = memo(PotWinnerComponent)
