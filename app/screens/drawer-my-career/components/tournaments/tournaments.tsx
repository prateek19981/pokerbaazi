import React, { useEffect } from 'react'
import { Image, ScrollView, Text, View } from 'react-native'
import { styles } from './tournaments.styles'
import { CardView, LoadProgress } from '@components'
import { CircleProgress, HorizontalPropgress, StackedProgress } from '../progress/progress'
import { colors } from '@theme'
import Cup from '../../assets/cup.svg'
import Trophy from '../../assets/trophy.svg'
import Medal from '../../assets/medal.svg'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

const Cash = require('../../assets/cash/cash.png')

// These are temporary constants, used just for create screen
const statsInfo = [
  [
    { value: '5,534', title: 'Total Winnings', img: Cash },
    { value: '73', title: 'Tournaments Won', svg: Medal }
  ],
  [
    { value: '352', title: 'No. of tourneys cashed', svg: Trophy },
    { value: '874', title: 'Tournaments Played', svg: Cup }
  ],
]

const ScreenId = 'MyCareer.Tournament'

export const Tournaments = observer(() => {
  const rootStore = useStores()
  const { getMyCareerStats, tournamentPercentage, isStatsLoading } = rootStore.MyCareerStore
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

  useEffect(() => { getMyCareerStats(ScreenId) }, [])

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
      {isStatsLoading ? (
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
                        <Text style={styles.InfoValueText}>{item.value}</Text>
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
