import React, { useCallback } from 'react'
import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, CustomView,  IconAvatar } from '@components'
import { getAvatarIcon, getImage } from '@assets'
import { styles } from './winner-tile.styles'
import { convertNumberToCommasKLC } from '@services'
import { Winner } from '../../tcoc-daily-winners.props'
import { useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

export const WinnerTile: React.FC<{winner: Winner|null; tournamentName; tournamentId}> = ({winner, tournamentName, tournamentId}) => {
  const store = useStores()
  const navigation = useNavigation()
  const isGold = winner?.rank === 1
  const isSilver = winner?.rank === 2

  const onPress = useCallback(() => {
    navigation.navigate('DrawerMyCareer', {
      activeTab: 3,
      userId: winner?.winnerId,
      userName: winner?.username,
      from: 'NPSDailyWinners' })

    trackEventCleverTap(TRACK_EVENTS.NPS_WINNER_USER_CLICKED, store.AuthStore, {
      userId: winner?.winnerId,
      username: winner?.username,
      rank: winner?.rank,
      win_amount: winner?.prizeAmount,
      tournament_name: tournamentName,
      tournament_id: tournamentId,
      action: 'winner_clicked'
    })

  }, [winner?.winnerId, winner?.username])

  if (!winner) {
    return <CustomView style={styles.EmptyView}/>
  }

  if (isGold) {
    return (
      <CustomTouchableOpacity onPress={onPress} style={styles.GoldTileContainer}>
        <CustomImage source={getImage('nps_gold_medal')} style={styles.Medal}/>
        {!!winner.dealMakingAccepted && <CustomImage source={getImage('nps_deal')} style={styles.Deal}/>}
        <CustomView style={styles.WinnerInfoContainer}>
          <CustomImageBackground style={styles.GoldenAvatarRing} source={getImage('gold_ring')}>
            <CustomView style={styles.GoldenAvatarContainer}>
              <IconAvatar
                style={styles.GoldenAvatarImage}
                activeAvatar={winner?.activeAvatar}
                icon={getAvatarIcon(Number(winner?.avatarId))}
                avatarExternalImage={winner?.avatarExternalImage}
              />
            </CustomView>
          </CustomImageBackground>
          <CustomImageBackground style={styles.GoldenNameContainer} source={getImage('gold_label')}>
            <CustomFastText style={styles.GoldenWinnerName} numberOfLines={1}>{winner?.username}</CustomFastText>
          </CustomImageBackground>
          <CustomFastText style={styles.GoldenWinnerState} numberOfLines={1}>{winner?.state}</CustomFastText>
        </CustomView>
        <CustomView style={styles.GoldPrizeAmountContainer}>
          <CustomFastText style={styles.GoldPrizeAmount}>{`₹${convertNumberToCommasKLC(winner?.prizeAmount, true, false, false, true)}`}</CustomFastText>
        </CustomView>
      </CustomTouchableOpacity>
    )
  }
  if (isSilver) {
    return (
      <CustomTouchableOpacity onPress={onPress} style={styles.SilverTileContainer}>
        <CustomImage source={getImage('nps_silver_medal')} style={styles.Medal}/>
        {!!winner.dealMakingAccepted && <CustomImage source={getImage('nps_deal')} style={styles.Deal}/>}
        <CustomView style={styles.WinnerInfoContainer}>
          <CustomImageBackground style={styles.SilverAvatarRing} source={getImage('silver_ring')}>
            <CustomView style={styles.SilverAvatarContainer}>
              <IconAvatar
                style={styles.SilverAvatarImage}
                activeAvatar={winner?.activeAvatar}
                icon={getAvatarIcon(Number(winner?.avatarId))}
                avatarExternalImage={winner?.avatarExternalImage}
              />
            </CustomView>
          </CustomImageBackground>
          <CustomImageBackground style={styles.SilverNameContainer} source={getImage('silver_label')}>
            <CustomFastText style={styles.SilverWinnerName} numberOfLines={1}>{winner?.username}</CustomFastText>
          </CustomImageBackground>
          <CustomFastText style={styles.SilverWinnerState} numberOfLines={1}>{winner?.state}</CustomFastText>
        </CustomView>
        <CustomView style={styles.SilverPrizeAmountContainer}>
          <CustomFastText style={styles.SilverPrizeAmount}>{`₹${convertNumberToCommasKLC(winner?.prizeAmount, true, false, false, true)}`}</CustomFastText>
        </CustomView>
      </CustomTouchableOpacity>
    )
  }

  return (
    <CustomTouchableOpacity onPress={onPress} style={styles.BronzeTileContainer}>
      <CustomImage source={getImage('nps_bronze_medal')} style={styles.Medal}/>
      {!!winner.dealMakingAccepted && <CustomImage source={getImage('nps_deal')} style={styles.Deal}/>}
      <CustomView style={styles.WinnerInfoContainer}>
        <CustomImageBackground style={styles.BronzeAvatarRing} source={getImage('bronze_ring')}>
          <CustomView style={styles.BronzeAvatarContainer}>
            <IconAvatar
              style={styles.BronzeAvatarImage}
              activeAvatar={winner?.activeAvatar}
              icon={getAvatarIcon(Number(winner?.avatarId))}
              avatarExternalImage={winner?.avatarExternalImage}
            />
          </CustomView>
        </CustomImageBackground>
        <CustomImageBackground style={styles.BronzeNameContainer} source={getImage('bronze_label')}>
          <CustomFastText style={styles.BronzeWinnerName} numberOfLines={1}>{winner?.username}</CustomFastText>
        </CustomImageBackground>
        <CustomFastText style={styles.BronzeWinnerState} numberOfLines={1}>{winner?.state}</CustomFastText>
      </CustomView>
      <CustomView style={styles.BronzePrizeAmountContainer}>
        <CustomFastText style={styles.BronzePrizeAmount}>{`₹${convertNumberToCommasKLC(winner?.prizeAmount, true, false, false, true)}`}</CustomFastText>
      </CustomView>
    </CustomTouchableOpacity>
  )
}