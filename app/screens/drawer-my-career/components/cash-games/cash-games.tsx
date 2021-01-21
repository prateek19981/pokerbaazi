import React, { useEffect } from 'react'
import { StyleSheet, View, Text } from 'react-native'
import { CardView, LoadProgress, useToaster } from '@components'
import { styles } from './cash-games-style'
import { CircleProgress, HorizontalPropgress, StackedProgress } from '../progress/progress'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const ScreenId = 'MyCareer.CashGame'

export const CashGames = observer(() => {
  const rootStore = useStores()
  const { getMyCareerStats, cashPercentage, isStatsLoading } = rootStore.MyCareerStore
  const { userId } = rootStore.AuthDetails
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
  } = cashPercentage
  useToaster(ScreenId, rootStore.MyCareerStore)

  useEffect(() => { getMyCareerStats(ScreenId, 'cash', userId) }, [])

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
      {isStatsLoading[ScreenId] ? (
        <LoadProgress visible={true}/>
      ) : (
        <>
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
        </>
      )}
    </View>
  )
})
