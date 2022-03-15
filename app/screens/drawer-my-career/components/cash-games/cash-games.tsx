import React, { useEffect } from 'react'
import { Text, View } from 'react-native'

import { CardView, CustomTouchableOpacity, Filter, LoadProgress } from '@components'
import { colors, Icon, useTheme } from '@theme'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { CircleProgress, HorizontalProgress, StackedProgress } from '../progress/progress'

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
          />
          <View style={styles.Wrapper}>
            <CardView style={styles.CircularProgressContainer}>
              <CircleProgress
                VPIPProgressColor={colors.palette.red06}
                PFRProgressColor={isDark ? colors.palette.blue : colors.palette.blue67}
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
            <CardView style={styles.HorizontalProgressContainer}>
              <View style={styles.SpaceBetweenRow}>
                <View style={styles.SpaceBetweenRow}>
                  <Text style={styles.MultiHorizontalProgressLeftValueText}>{wtsd}%</Text>
                  <InfoIconTextWrapper
                    text={'WTSD'}
                    textStyle={styles.MultiHorizontalProgressLeftTitle}
                    onPress={openWTSDModal}
                    infoIconColor={ colors.palette.orange1B}
                  />
                </View>
                <View style={styles.SpaceBetweenRow}>
                  <InfoIconTextWrapper
                    text={'WSD'}
                    textStyle={styles.MultiHorizontalProgressRightTitle}
                    onPress={openWSDModal}
                    align={'left'}
                  />
                  <Text style={styles.MultiHorizontalProgressRightValueText}>{wsd}%</Text>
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
                  <InfoIconTextWrapper text={'Steal'} textStyle={styles.StealText} onPress={openStealModal} infoIconColor={colors.palette.grayCB} infoIconSize={13}/>
                </View>
                <View style={styles.StealProgressContainer}>
                  <Text style={styles.ProgressText}>{steal}%</Text>
                  <HorizontalProgress
                    inactiveProgressColor={colors.palette.black08}
                    progressColor={colors.palette.orangeFF9}
                    progress={steal}
                    style={styles.HorizontalProgress}
                  />
                </View>
              </CardView>
              <View style={styles.MarginBetweenRow}/>
              <CardView style={styles.RowProgressContainer}>
                <View style={styles.SpaceBetweenRow}>
                  <InfoIconTextWrapper text={'Check Raise'} textStyle={styles.StealText} onPress={openStealModal} infoIconColor={colors.palette.grayCB} infoIconSize={13}/>
                </View>
                <View style={styles.StealProgressContainer}>
                  <Text style={styles.ProgressText}>{checkRaise}%</Text>
                  <HorizontalProgress
                    inactiveProgressColor={colors.palette.black08}
                    progressColor={colors.palette.orangeFF9}
                    progress={checkRaise}
                    style={styles.HorizontalProgress}
                  />
                </View>
              </CardView>
            </View>
            {/* <CardView style={styles.InfoContainer}>
              {BetInfo.map((item, index) => {
                return (
                  <View key={index} style={[styles.Center, index !== 0 && styles.LeftBorder]}>
                    <Text style={styles.InfoPercentageText}>{item.progress}</Text>
                    <InfoIconTextWrapper text={item.text} textStyle={styles.InfoText} onPress={item.onInfoIconPress}/>
                  </View>
                )
              })}
            </CardView> */}
            <UserHandStats data = {BetInfo}/>
          </View>
        </>
      )}
    </View>
  )
})
