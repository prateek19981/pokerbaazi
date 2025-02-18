import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView, SwipeModal } from '@components'
import { SnackbarStatus, ToasterPriority } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './pt-all-tickets-modal.styles.ts'

interface IPtInfoModal {
  isVisible: boolean
  onModalHide: FunctionType
  tickets: Array<{
    type: string
    value: number
    tournamentName: string
  }>
}

export const PtAllTicketsModal: React.FunctionComponent<IPtInfoModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, tickets = [] } = props
  const navigation = useNavigation()
  const store = useStores()

  const onClickTournament = (tourney) => {
    const diffInTime = new Date(tourney?.endDate).getTime() - new Date().getTime()
    if (tourney?.endDate && diffInTime >= 0) {
      const {
        tourneyId,
        serverId,
        gameType,
        serverUrl,
        tourneyName,
        tourneyShortName,
        lobbyId,
        buyIn,
        tourneyCoinType,
        lobbyName,
        isNGE,
        status
      } = tourney
      navigation.navigate(isNGE ? 'HomeTourneyDetailsV2' : 'HomeTourneyDetails', {
        tourney: {
          tourneyId: tourneyId,
          serverId: serverId,
          gameType: gameType,
          serverUrl: serverUrl,
          tourneyName: tourneyName,
          tourneyShortName: tourneyShortName,
          lobbyId: lobbyId,
          buyIn: buyIn,
          tourneyCoinType: tourneyCoinType,
          lobbyName: lobbyName,
          isNGE: isNGE,
          status: status
        }
      })
    } else {
      store.ToasterStore.showSnackbar(
        { status: SnackbarStatus.ERROR, error: 'This tournament is no longer available.' },
        { translate: false, priority: ToasterPriority.HIGH }
      )
    }
  }
  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }

  return (
    <SwipeModal
      tag={'PtInfoModal'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.InfoDetailsContainer}>
        <CustomView style={styles.InfoHeaderRow}>
          <CustomImage style={styles.InfoIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
          <CustomText style={styles.InfoTitle}>{'All Tickets'}</CustomText>
        </CustomView>
        <CustomView style={styles.InfoDetails}>
          {tickets?.map((ticket) => (
            <CustomView key={ticket.tournamentName} style={styles.InfoDetailsRow}>
              <CustomImage style={styles.CoinsIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
              <CustomTouchableOpacity style={styles.Flex1} hitSlop={hitSlop} onPress={() => onClickTournament(ticket?.tournamentDetails)}>
                <CustomText style={styles.InfoDetailsTitle}>{ticket.tournamentName}</CustomText>
              </CustomTouchableOpacity>
            </CustomView>
          ))}
        </CustomView>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}
