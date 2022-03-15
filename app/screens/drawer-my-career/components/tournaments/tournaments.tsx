import React, { useEffect } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { colors, Icon, useTheme } from '@theme'
import { CardView, CustomImage, CustomTouchableOpacity, Filter, LoadProgress } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC, images } from '@utils'
import { DIALOG_STATE } from '@constants'

import { CircleProgress, HorizontalProgress, ProgressBar, StackedProgress } from '../progress/progress'
import Cup from '../../assets/cup.svg'
import Trophy from '../../assets/trophy.svg'
import Medal from '../../assets/medal.svg'

import { makeStyles } from './tournaments.styles'
import { UserHandStats } from '../user-hand-stats/user-hand-stats'

const ScreenId = 'MyCareer.Tournament'
const filters = [
  { name: 'All', id: 0 },
  { name: 'Texas', id: 1 },
  { name: '4 PLO', id: 2 },
  { name: '5 PLO', id: 17 },
  { name: '6 PLO', id: 20 }
]
const gameType = 'tournament'
const miniGameType = ['0', '1', '2', '17', '20']

const InfoIconTextWrapper = ({ text, textStyle, onPress, infoIconColor = colors.palette.blue67, align = 'right', infoIconSize = 9 }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <CustomTouchableOpacity onPress={onPress} style={styles.CenteredRow}>
      {align === 'left' && <Icon name={'info-icon-big'} color={infoIconColor} size={infoIconSize} />}
      <Text numberOfLines={1} style={textStyle}>{text}</Text>
      {align === 'right' && <Icon name={'info-icon-big'} color={infoIconColor} size={infoIconSize} />}
    </CustomTouchableOpacity>
  )
}

const BAR_WIDTH = 87

export const Tournaments = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { userId } = store.AuthStore
  const { userData, isLoading } = store.WinnersStore
  const { isStatsLoading, data, filter } = store.MyCareerStore
  const { totalWinnings, tournamentsWon, tournamentsCashed, tournamentsPlayed } = userData

  const {
    vpip = 0,
    pfr = 0,
    wtsd = 0,
    wsd = 0,
    steal = 0,
    checkRaise = 0,
    threeBet = 0,
    foldToThreeBet = 0,
    cbet = 0,
    foldToCbet = 0
  } = data?.[gameType]?.[userId]?.[filter[gameType]] || {}

  useEffect(() => {
    (async () => {
      await store.MyCareerStore.setFilter(gameType, 0)
      await store.MyCareerStore.getMyCareerStats(ScreenId, gameType, [userId], miniGameType)
      await store.WinnersStore.fetchUserDetails(ScreenId, userId)
    })()
    return () => {
      store.MyCareerStore.setStatsLoading(gameType, true)
    }
  }, [])

  const openDialog = (header, message) => {
    store.ToasterStore.showDialog({ id: ScreenId, status: DIALOG_STATE.NONE, header, message })
  }

  const openVPIPModal = () => {
    openDialog('accountApi.voluntarilyPutInPotHeader', 'accountApi.voluntarilyPutInPotMessages')
  }

  const openPFRModal = () => {
    openDialog('accountApi.preFlopRaiseHeader', 'accountApi.preFlopRaiseMessage')
  }

  const openWSDModal = () => {
    openDialog('accountApi.wonShowdownHeader', 'accountApi.wonShowdownMessage')
  }

  const openWTSDModal = () => {
    openDialog('accountApi.wentToShowdownHeader', 'accountApi.wentToShowdownMessage')
  }

  const openStealModal = () => {
    openDialog('accountApi.stealHeader', 'accountApi.stealMessage')
  }

  const openCheckRaiseModal = () => {
    openDialog('accountApi.checkRaiseHeader', 'accountApi.checkRaiseMessage')
  }

  const openThreeBetModal = () => {
    openDialog('accountApi.threeBetHeader', 'accountApi.threeBetMessage')
  }

  const openFoldToThreeBetModal = () => {
    openDialog('accountApi.foldToThreeBetHeader', 'accountApi.foldToThreeBetMessage')
  }

  const openCBetModal = () => {
    openDialog('accountApi.cBetHeader', 'accountApi.cBetMessage')
  }

  const openFoldToCModal = () => {
    openDialog('accountApi.foldTocBetHeader', 'accountApi.foldTocBetMessage')
  }

  const BetInfo = [
    {
      progress: `${threeBet}%`,
      text: '3-Bet',
      onInfoIconPress: openThreeBetModal,
      color: colors.palette.yellowFFD,
      backgroundColor: colors.palette.redFF5
    },
    {
      progress: `${foldToThreeBet}%`,
      text: 'Fold to 3-Bet',
      onInfoIconPress: openFoldToThreeBetModal,
      color: colors.palette.orangeFF,
      backgroundColor: colors.palette.orangeFF70
    },
    {
      progress: `${cbet}%`,
      text: 'C-Bet',
      onInfoIconPress: openCBetModal,
      color: colors.palette.redE0,
      backgroundColor: colors.palette.yellowFFB
    },
    {
      progress: `${foldToCbet}%`,
      text: 'Fold to C-Bet',
      onInfoIconPress: openFoldToCModal,
      color: colors.palette.green1D,
      backgroundColor: colors.palette.green1D
    },
  ]

  const statsInfo = [
    [
      { value: totalWinnings, title: 'Total Winnings', img: images['image_cash'], isAmount: true },
      { value: tournamentsWon, title: 'Tournaments Won', svg: Medal }
    ],
    [
      { value: tournamentsCashed, title: 'Tournaments Cashed', svg: Trophy },
      { value: tournamentsPlayed, title: 'Tournaments Played', svg: Cup }
    ],
  ]


  console.log(" checkRaise====> ", checkRaise)

  return (
    <View style={styles.Container}>
      {(isStatsLoading[gameType] || isLoading) ? (
        <LoadProgress visible={true}/>
      ) : (
        <>
          <Filter
            filterKey={'id'}
            selectedFilter={filter[gameType]}
            onChange={(item) => { item && store.MyCareerStore.setFilter(gameType, item.id) }}
            filterList={filters}
            filterButtonStyle={styles.FilterButton}
          />
          <ScrollView contentContainerStyle={styles.scroll}>
            <View style={styles.MeterContainer}>
              <CardView style={styles.CircularProgressContainer}>
                <CircleProgress
                  VPIPProgressColor={colors.palette.red06}
                  PFRProgressColor={colors.palette.blue67}
                  vpip={vpip}
                  pfr={pfr}
                >
                  <View style={styles.CircleProgressInfoContainer}>
                    <Text style={styles.CircleProgressUpperText}>{vpip}%</Text>
                    <InfoIconTextWrapper
                      text={'VPIP'}
                      textStyle={styles.CircleProgressUpperTitle}
                      onPress={openVPIPModal}
                      infoIconColor={colors.palette.grey777}
                    />
                    <Text style={styles.CircleProgressLowerText}>{pfr}%</Text>
                    <InfoIconTextWrapper
                      infoIconColor={colors.palette.grey777}
                      text={'PFR'}
                      textStyle={styles.CircleProgressLowerTitle}
                      onPress={openPFRModal}
                    />
                  </View>
                </CircleProgress>
              </CardView>
              <CardView style={styles.CircularProgressContainer}>
                <CircleProgress
                  VPIPProgressColor={colors.palette.red06}
                  PFRProgressColor={colors.palette.blue67}
                  vpip={vpip}
                  pfr={pfr}
                >
                  <View style={styles.CircleProgressInfoContainer}>
                    <Text style={styles.CircleProgressUpperText}>{wtsd}%</Text>
                    <InfoIconTextWrapper
                      text={'WTSD'}
                      textStyle={styles.CircleProgressUpperTitle}
                      onPress={openWTSDModal}
                      infoIconColor={colors.palette.grey777}
                    />
                    <Text style={styles.CircleProgressLowerText}>{wsd}%</Text>
                    <InfoIconTextWrapper
                      infoIconColor={colors.palette.grey777}
                      text={'WSD'}
                      textStyle={styles.CircleProgressLowerTitle}
                      onPress={openWSDModal}
                    />
                  </View>
                </CircleProgress>
              </CardView>
            </View>
            <View style={styles.RaiseProgressWrapper}>
              <CardView style={[styles.RowProgressContainer]}>
                <View style={styles.HorizontalProgressContentContainer}>
                  <View style={styles.SpaceBetweenRow}>
                    <InfoIconTextWrapper text={'Steal'} textStyle={styles.StealText} onPress={openStealModal} infoIconColor={colors.palette.grayCB} infoIconSize={13}/>
                  </View>
                  <View style={styles.StealProgressContainer}>
                    <Text style={styles.ProgressText}>{steal}%</Text>
                    <ProgressBar progress={steal} barWidth={BAR_WIDTH} containerStyle={styles.ProgressContainer} />
                  </View>
                </View>
                <View style={styles.HorizontalProgressContentContainer}>
                  <View style={styles.SpaceBetweenRow}>
                    <InfoIconTextWrapper text={'Check Raise'} textStyle={styles.StealText} onPress={openStealModal} infoIconColor={colors.palette.grayCB} infoIconSize={13}/>
                  </View>
                  <View style={styles.StealProgressContainer}>
                    <Text style={styles.ProgressText}>{checkRaise}%</Text>
                    <ProgressBar progress={checkRaise} barWidth={BAR_WIDTH} containerStyle={styles.ProgressContainer} />
                  </View>
                </View>
              </CardView>
              <View style={styles.MarginBetweenRow}/>
            </View>
            <UserHandStats data = {BetInfo}/>
          </ScrollView>
        </>
      )}
    </View>
  )
})
