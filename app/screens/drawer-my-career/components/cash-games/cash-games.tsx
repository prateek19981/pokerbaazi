import React, { useEffect } from 'react'
import { Text, View, ScrollView } from 'react-native'

import { CardView, CustomTouchableOpacity, Filter, LoadProgress } from '@components'
import { colors, Icon, useTheme } from '@theme'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { CircleProgress, HorizontalProgress, ProgressBar, StackedProgress } from '../progress/progress'

import { makeStyles } from './cash-games-style'
import { UserHandStats } from '../user-hand-stats/user-hand-stats'

const ScreenId = 'MyCareer.CashGame'
const filters = [
  { name: 'All', id: 0 },
  { name: 'Texas', id: 1 },
  { name: '4 PLO', id: 2 },
  { name: '5 PLO', id: 17 },
  { name: '6 PLO', id: 20 }
]
const gameType = 'cash'
const miniGameType = ['0', '1', '2', '17', '20']
const BAR_WIDTH = 87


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

export const CashGames = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { userId } = store.AuthStore
  const { isStatsLoading, data, filter } = store.MyCareerStore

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
    store.MyCareerStore.setFilter(gameType, 0)
    store.MyCareerStore.getMyCareerStats(ScreenId, gameType, [userId], miniGameType)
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
      progress: `${foldToCbet}%`,
      text: 'Fold to C-Bet',
      onInfoIconPress: openFoldToCModal,
      color: colors.palette.redE0,
      backgroundColor: colors.palette.yellowFFB
    },
    {
      progress: `${cbet}%`,
      text: 'C-Bet',
      onInfoIconPress: openCBetModal,
      color: colors.palette.green1D,
      backgroundColor: colors.palette.green1D
    },
  ]

  return (
    <View style={styles.Container}>
      {isStatsLoading[gameType] ? (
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
          <ScrollView contentContainerStyle={styles.Wrapper}>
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
                    <ProgressBar progress={steal} barWidth={BAR_WIDTH} containerStyle={styles.ProgressContainer} />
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
