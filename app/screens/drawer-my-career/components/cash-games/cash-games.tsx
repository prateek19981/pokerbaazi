import React from 'react'
import { StyleSheet, View, Text } from 'react-native'
import { CardView } from '@components'
import { styles } from './cash-games-style'
import { CircleProgress, HorizontalPropgress, StackedProgress } from '../progress/progress'
import { colors } from '@theme'

// This is temporary data, used just for create screen
const BetInfo = [
  {
    progress: '74%',
    text: '3-Bet'
  },
  {
    progress: '74%',
    text: 'Fold to 3-Bet'
  },
  {
    progress: '74%',
    text: 'C-Bet'
  },
  {
    progress: '74%',
    text: 'Fold to C-Bet'
  },
]

export const CashGames = () => {
  return (
    <View style={styles.Container}>
      <CardView style={styles.CircularProgressContainer}>
        <CircleProgress
          VPIPProgressColor={colors.palette.red06}
          PFRProgressColor={colors.palette.blue67}
        >
          <View style={styles.CircleProgressInfoContainer}>
            <Text style={styles.CircleProgressUpperText}>24%</Text>
            <Text style={styles.CircleProgressUpperTitle}>VPIP</Text>
            <Text style={styles.CircleProgressLowerText}>35%</Text>
            <Text style={styles.CircleProgressLowerTitle}>PFR</Text>
          </View>
        </CircleProgress>
      </CardView>
      <CardView style={styles.HorizontalProgressContainer}>
        <View style={styles.SpaceBetweenRow}>
          <View style={styles.SpaceBetweenRow}>
            <Text style={styles.MultiHorizontalProgressLeftValueText}>18%</Text>
            <Text style={styles.MultiHorizontalProgressLeftTitle}>WTSD</Text>
          </View>
          <View style={styles.SpaceBetweenRow}>
            <Text style={styles.MultiHorizontalProgressRightTitle}>WTSD</Text>
            <Text style={styles.MultiHorizontalProgressRightValueText}>18%</Text>
          </View>
        </View>
        <StackedProgress
          inactiveProgressColor={colors.palette.grey3E3}
          WTSDProgressColor={colors.palette.orange1B}
          WSDProgressColor={colors.palette.blue67}
          WTSDProgress={18}
          WSDProgress={50 - 18}
          inactiveProgress={20}
          style={styles.MultiHorizontalProgressContainer}
        />
      </CardView>
      <View style={styles.RaiseProgressWrapper}>
        <CardView style={styles.RowProgressContainer}>
          <View style={styles.SpaceBetweenRow}>
            <Text style={styles.ProgressText}>18%</Text>
            <Text style={styles.StealText}>Steal %</Text>
          </View>
          <HorizontalPropgress
            inactiveProgressColor={colors.palette.grey3E3}
            progressColor={colors.palette.blue67}
            progress={30}
            inactiveProgress={50}
            style={styles.HorizontalProgress}
          />
        </CardView>
        <View style={styles.MarginBetweenRow}/>
        <CardView style={styles.RowProgressContainer}>
          <View style={styles.SpaceBetweenRow}>
            <Text style={styles.ProgressText}>18%</Text>
            <Text style={styles.StealText}>Check Raise %</Text>
          </View>
          <HorizontalPropgress
            inactiveProgressColor={colors.palette.grey3E3}
            progressColor={colors.palette.blue67}
            progress={30}
            inactiveProgress={50}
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
    </View>
  )
}
