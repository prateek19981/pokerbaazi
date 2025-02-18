import { SnackbarStatus, ToasterPriority } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import React, { useRef, useState } from 'react'

import {
  CustomButton,
  CustomImage,
  CustomLinearGradient,
  CustomLottieView,
  CustomLottieViewRef,
  CustomText,
  CustomTouchableOpacity,
  CustomView
} from '@components'

import { Lotties, getImage } from '@assets'
import { makeStyles } from './pt-claim-screen.styles'
import { colors } from '@theme'

interface PtClaimScreenProps {
  amount: string
  continueAction: FunctionType
  ticketCount: string
}
export const PtClaimScreen: React.FunctionComponent<PtClaimScreenProps> = (props) => {
  const styles = makeStyles(colors)
  const { amount = '', continueAction, tickets } = props.route.params || {}
  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }
  const [showLottie, setShowLottie] = useState(true)

  const lottieRef = useRef<CustomLottieViewRef>(null)
  const navigation = useNavigation()
  const store = useStores()
  const onClickTournament = (tourney) => {
    const diffInTime = new Date(tourney?.endDate).getTime() - new Date().getTime()
    if (tourney?.endDate && diffInTime > 0) {
      navigation.navigate(tourney.isNGE ? 'HomeTourneyDetailsV2' : 'HomeTourneyDetails', {
        tourney: {
          tourneyId: tourney.tourneyId,
          serverId: tourney.serverId,
          gameType: tourney.gameType,
          serverUrl: tourney.serverUrl,
          tourneyName: tourney.tourneyName,
          tourneyShortName: tourney.tourneyShortName,
          lobbyId: tourney.lobbyId,
          buyIn: tourney.buyIn,
          tourneyCoinType: tourney.tourneyCoinType,
          lobbyName: tourney.lobbyName,
          isNGE: tourney.isNGE,
          status: tourney.status
        }
      })
    } else {
      store.ToasterStore.showSnackbar(
        { status: SnackbarStatus.ERROR, error: 'This tournament is no longer available.' },
        { translate: false, priority: ToasterPriority.HIGH }
      )
    }
  }

  return (
    <CustomView style={styles.MainContainer}>
      {showLottie && (
        <CustomLottieView
          ref={lottieRef}
          style={styles.CustomLottieView}
          source={Lotties.OfcConfettie}
          loop={false}
          autoPlay={true}
          resizeMode={'cover'}
          onAnimationFinish={() => setShowLottie(false)}
        />
      )}
      <CustomImage source={getImage('image_congrats_bg')} style={styles.Background} resizeMode={'cover'} />
      <CustomView style={styles.HeaderTextContainer}>
        <CustomText style={styles.HeadingText}>Congratulations!</CustomText>
        <CustomText style={styles.SubHeadingText}>You unlocked</CustomText>
      </CustomView>
      <CustomView style={styles.RewardContainer}>
        {amount != '' && (
          <CustomView style={styles.RewardSubContainer}>
            <CustomImage source={getImage('image_cash_money_icon')} style={styles.Cash} />
            <CustomLinearGradient colors={[colors.palette.grey001, colors.palette.brown010]} style={styles.CreditedContainer}>
              <CustomView style={styles.CreditedTextContainer}>
                <CustomText style={styles.CreditedValueText}>{`+ ₹${amount}`}</CustomText>
                <CustomText style={styles.CreditedText}>Cashback</CustomText>
              </CustomView>
            </CustomLinearGradient>
          </CustomView>
        )}
        {!!tickets.length && (
          <CustomView style={styles.RewardSubContainer}>
            <CustomImage source={getImage('image_tickets_icon')} style={styles.Ticket} />
            <CustomLinearGradient colors={[colors.palette.grey001, colors.palette.brown010]} style={styles.CreditedContainer}>
              <CustomView style={styles.CreditedTextContainer}>
                <CustomView style={styles.TicketContainer}>
                  {tickets.map((el, index) => (
                    <CustomTouchableOpacity key={index} hitSlop={hitSlop} onPress={() => onClickTournament(el?.tournamentDetails)}>
                      <CustomText style={[styles.CreditedText, styles.TextDecoration]}>{el.tournamentName}</CustomText>
                    </CustomTouchableOpacity>
                  ))}
                </CustomView>
              </CustomView>
            </CustomLinearGradient>
          </CustomView>
        )}
      </CustomView>

      <CustomView style={styles.ButtonWrapper}>
        <CustomButton title={'Continue'} containerStyle={styles.ButtonContainer} titleStyle={styles.ButtonTitle} onPress={continueAction} />
      </CustomView>
    </CustomView>
  )
}
