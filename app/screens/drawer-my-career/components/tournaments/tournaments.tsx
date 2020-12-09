import React from 'react'
import { Image, Text, View } from 'react-native'
import { styles } from './tournaments.styles'
import { CardView } from '@components'
import { CircleProgress, HorizontalPropgress, StackedProgress } from '../progress/progress'
import { colors } from '@theme'
import Cup from '../../assets/cup.svg'
import Trophy from '../../assets/trophy.svg'
import Medal from '../../assets/medal.svg'

const Cash = require('../../assets/cash/cash.png')

// These are temporary constants, used just for create screen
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

export const Tournaments = () => {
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
    </View>
  )
}
