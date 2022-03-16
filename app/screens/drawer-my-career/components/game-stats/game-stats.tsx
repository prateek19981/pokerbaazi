import React, { useEffect, useMemo } from 'react'
import { ScrollView, Text, View } from 'react-native'

import { CardView, CustomTouchableOpacity, Filter, LoadProgress } from '@components'
import { colors, Icon, useTheme } from '@theme'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { CircleProgress, CircleProgressLabelValue, ProgressBar } from '../progress/progress'

import { makeStyles } from './game-stats.styles'
import { UserHandStats } from '../user-hand-stats/user-hand-stats'
import { GameStatsProps } from './game-stats.props'
import { styles } from '../../../cashier-add-card/cashier-add-card.styles'

const filters = [
  { name: 'All', id: 0 },
  { name: 'Texas', id: 1 },
  { name: '4 PLO', id: 2 },
  { name: '5 PLO', id: 17 },
  { name: '6 PLO', id: 20 }
]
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

export const GameStats: React.FunctionComponent<GameStatsProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const {
    gameType,
    ScreenId
  } = props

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

  useMemo(() => {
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
      backgroundColor: colors.palette.yellowFFD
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
      color: colors.palette.green1D,
      backgroundColor: colors.palette.green1D
    },
    {
      progress: `${foldToCbet}%`,
      text: 'Fold to C-Bet',
      onInfoIconPress: openFoldToCModal,
      color: colors.palette.redE0,
      backgroundColor: colors.palette.redE0
    },
  ]

  return (
    <View style={styles.Container}>
      {isStatsLoading[gameType] ? (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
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
                  VPIPProgressColor={colors.palette.green1D}
                  PFRProgressColor={colors.palette.yellowFFD}
                  vpip={vpip}
                  pfr={pfr}
                />
                <View style={styles.CircleProgressLabelContainer}>
                  <CircleProgressLabelValue color={colors.palette.yellowFFD} onPress={openVPIPModal} value={vpip} label={'VPIP'} infoIconColor={colors.palette.grey777}/>
                  <CircleProgressLabelValue color={colors.palette.green1D} onPress={openPFRModal} value={pfr} label={'PFR'} infoIconColor={colors.palette.grey777}/>
                </View>
              </CardView>
              <CardView style={styles.CircularProgressContainer}>
                <CircleProgress
                  VPIPProgressColor={colors.palette.green1D}
                  PFRProgressColor={colors.palette.yellowFFD}
                  vpip={wtsd}
                  pfr={wsd}
                />
                <View style={styles.CircleProgressLabelContainer}>
                  <CircleProgressLabelValue color={colors.palette.yellowFFD} onPress={openWTSDModal} value={wtsd} label={'WTSD'} infoIconColor={colors.palette.grey777}/>
                  <CircleProgressLabelValue color={colors.palette.green1D} onPress={openWSDModal} value={wsd} label={'WSD'} infoIconColor={colors.palette.grey777}/>
                </View>
              </CardView>
            </View>
            <View style={styles.RaiseProgressWrapper}>
              <CardView style={styles.RowProgressContainer}>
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
                    <InfoIconTextWrapper text={'Check Raise'} textStyle={styles.StealText} onPress={openCheckRaiseModal} infoIconColor={colors.palette.grey777} infoIconSize={13}/>
                  </View>
                  <View style={styles.StealProgressContainer}>
                    <Text style={styles.ProgressText}>{checkRaise}%</Text>
                    <ProgressBar progress={steal} barWidth={BAR_WIDTH} containerStyle={styles.ProgressContainer} />
                  </View>
                </View>
              </CardView>
              <View style={styles.MarginBetweenRow}/>
            </View>
            <UserHandStats data={BetInfo}/>
          </ScrollView>
        </>
      )}
    </View>
  )
})
