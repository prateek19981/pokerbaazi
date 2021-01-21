import React, { useEffect } from 'react'
import { Image, ScrollView, Text, View } from 'react-native'
import { styles } from './tournaments.styles'
import { CardView, LoadProgress, useToaster } from '@components'
import { CircleProgress, HorizontalPropgress, StackedProgress } from '../progress/progress'
import { colors } from '@theme'
import Cup from '../../assets/cup.svg'
import Trophy from '../../assets/trophy.svg'
import Medal from '../../assets/medal.svg'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { GAME_TYPES } from '../../../drawer-hand-history/constants'
import { convertNumberToCommasKLC } from '@utils'

const Cash = require('../../assets/cash/cash.png')

const ScreenId = 'MyCareer.Tournament'

export const Tournaments = observer(() => {
  const rootStore = useStores()
  const { userData, fetchUserDetails, isLoading } = rootStore.WinnersStore
  const { userId } = rootStore.AuthDetails
  const { getMyCareerStats, tournamentPercentage, isStatsLoading } = rootStore.MyCareerStore
  const {
    totalWinnings,
    tournamentsWon,
    tournamentsCashed,
    tournamentsPlayed,
  } = userData
  const {
    vpip,
    pfr,
    wtsd,
    wsd,
    steal,
    checkRaise,
    threeBet,
    foldToThreeBet,
    cbet,
    foldToCbet
  } = tournamentPercentage
  useToaster(ScreenId, rootStore.MyCareerStore)
  useToaster(ScreenId, rootStore.WinnersStore)

  useEffect(() => {
    (async () => {
      await getMyCareerStats(ScreenId, 'tournament', userId)
      await fetchUserDetails(ScreenId, userId)
    })()
  }, [])

  const statsInfo = [
    [
      { value: totalWinnings, title: 'Total Winnings', img: Cash, isAmount: true },
      { value: tournamentsWon, title: 'Tournaments Won', svg: Medal }
    ],
    [
      { value: tournamentsCashed, title: 'No. of tourneys cashed', svg: Trophy },
      { value: tournamentsPlayed, title: 'Tournaments Played', svg: Cup }
    ],
  ]

  const BetInfo = [
    {
      progress: `${threeBet}%`,
      text: '3-Bet'
    },
    {
      progress: `${foldToThreeBet}%`,
      text: 'Fold to 3-Bet'
    },
    {
      progress: `${cbet}%`,
      text: 'C-Bet'
    },
    {
      progress: `${foldToCbet}%`,
      text: 'Fold to C-Bet'
    },
  ]

  return (
    <View style={styles.Container}>
      {(isStatsLoading[ScreenId] || isLoading) ? (
        <LoadProgress visible={true}/>
      ) : (
        <ScrollView>
          <CardView style={styles.CircularProgressContainer}>
            <CircleProgress
              VPIPProgressColor={colors.palette.red06}
              PFRProgressColor={colors.palette.blue67}
              vpip={vpip}
              pfr={pfr}
            >
              <View style={styles.CircleProgressInfoContainer}>
                <Text style={styles.CircleProgressUpperText}>{vpip}%</Text>
                <Text style={styles.CircleProgressUpperTitle}>VPIP</Text>
                <Text style={styles.CircleProgressLowerText}>{pfr}%</Text>
                <Text style={styles.CircleProgressLowerTitle}>PFR</Text>
              </View>
            </CircleProgress>
          </CardView>
          <CardView style={styles.HorizontalProgressContainer}>
            <View style={styles.SpaceBetweenRow}>
              <View style={styles.SpaceBetweenRow}>
                <Text style={styles.MultiHorizontalProgressLeftValueText}>{wsd}%</Text>
                <Text style={styles.MultiHorizontalProgressLeftTitle}>WSD</Text>
              </View>
              <View style={styles.SpaceBetweenRow}>
                <Text style={styles.MultiHorizontalProgressRightTitle}>WTSD</Text>
                <Text style={styles.MultiHorizontalProgressRightValueText}>{wtsd}%</Text>
              </View>
            </View>
            <StackedProgress
              inactiveProgressColor={colors.palette.grey3E3}
              WTSDProgressColor={colors.palette.orange1B}
              WSDProgressColor={colors.palette.blue67}
              WTSDProgress={wtsd}
              WSDProgress={wsd}
              style={styles.MultiHorizontalProgressContainer}
            />
          </CardView>
          <View style={styles.RaiseProgressWrapper}>
            <CardView style={styles.RowProgressContainer}>
              <View style={styles.SpaceBetweenRow}>
                <Text style={styles.ProgressText}>{steal}%</Text>
                <Text style={styles.StealText}>Steal %</Text>
              </View>
              <HorizontalPropgress
                inactiveProgressColor={colors.palette.grey3E3}
                progressColor={colors.palette.blue67}
                progress={steal}
                style={styles.HorizontalProgress}
              />
            </CardView>
            <View style={styles.MarginBetweenRow}/>
            <CardView style={styles.RowProgressContainer}>
              <View style={styles.SpaceBetweenRow}>
                <Text style={styles.ProgressText}>{checkRaise}%</Text>
                <Text style={styles.StealText}>Check Raise %</Text>
              </View>
              <HorizontalPropgress
                inactiveProgressColor={colors.palette.grey3E3}
                progressColor={colors.palette.blue67}
                progress={checkRaise}
                style={styles.HorizontalProgress}
              />
            </CardView>
          </View>
          <CardView style={styles.InfoContainer}>
            {BetInfo.map((item, index) => {
              return (
                <View key={index} style={[styles.Center, index !== 0 && styles.LeftBorder]}>
                  <Text style={styles.InfoPercentageText}>{item.progress}</Text>
                  <Text style={styles.InfoText}>{item.text}</Text>
                </View>
              )
            })}
          </CardView>
          <CardView style={styles.InfoDataContainer}>
            {statsInfo.map((row, rowIndex) => {
              return (
                <View key={rowIndex} style={[styles.InfoDataRowWrapper, rowIndex !== 0 && styles.TopBorder]}>
                  {row.map((item, index) => {
                    const Path = item.svg ? item.svg : item.img
                    return (
                      <View key={index} style={[styles.DataItemContainer, index !== 0 && styles.LeftBorder]}>
                        {item.svg ? <Path/> : <Image source={Path}/>}
                        <Text style={styles.InfoValueText}>{item.isAmount ? '\u20B9' : ''}{convertNumberToCommasKLC(item.value, false, true)}</Text>
                        <Text style={styles.InfoTitleText}>{item.title}</Text>
                      </View>
                    )
                  })}
                </View>
              )
            })}
          </CardView>
        </ScrollView>
      )}
    </View>
  )
})
