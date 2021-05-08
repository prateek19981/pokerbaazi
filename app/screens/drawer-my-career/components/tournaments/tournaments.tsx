import React, { useEffect } from 'react'
import { ScrollView, Text, View, TouchableOpacity } from 'react-native'
import { styles } from './tournaments.styles'
import { CardView, Filter, LoadProgress, useToaster } from '@components'
import { CircleProgress, HorizontalPropgress, StackedProgress } from '../progress/progress'
import { colors, Icon } from '@theme'
import Cup from '../../assets/cup.svg'
import Trophy from '../../assets/trophy.svg'
import Medal from '../../assets/medal.svg'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { GAME_TYPES } from '../../../drawer-hand-history/constants'
import { convertNumberToCommasKLC, images } from '@utils'
import { DialogStateEnum } from '../../../../models/constants'
import { CustomImage } from '../../../../components/custom-image/custom-image'

const Cash = images['image_cash']

const ScreenId = 'MyCareer.Tournament'
const filters = [
  { name: 'All', id: 0 },
  { name: 'Texas', id: 1 },
  { name: '4 PLO', id: 2 },
  { name: '5 PLO', id: 17 }
]

export const Tournaments = observer(() => {
  const rootStore = useStores()
  const { userData, fetchUserDetails, isLoading } = rootStore.WinnersStore
  const { userId } = rootStore.AuthDetails
  const { getMyCareerStats, isStatsLoading, showDialog, data, setFilter, filter } = rootStore.MyCareerStore
  const {
    totalWinnings,
    tournamentsWon,
    tournamentsCashed,
    tournamentsPlayed,
  } = userData
  const payload = {
    gameType: 'tournament',
    userId: [userId],
    miniGameType: ['0', '1', '2', '17']
  }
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
  } = data?.[payload.gameType]?.[payload.userId[0]]?.[filter[ScreenId]] || {}
  useToaster(ScreenId, rootStore.MyCareerStore)
  useToaster(ScreenId, rootStore.WinnersStore)

  useEffect(() => {
    (async () => {
      setFilter(ScreenId, 0)
      await getMyCareerStats(ScreenId, payload.gameType, payload.userId, payload.miniGameType)
      await fetchUserDetails(ScreenId, userId)
    })()
  }, [])

  const openVPIPModal = () => {
    showDialog(ScreenId, DialogStateEnum.NONE, 'accountApi.voluntarilyPutInPotHeader', 'accountApi.voluntarilyPutInPotMessages')
  }

  const openPFRModal = () => {
    showDialog(ScreenId, DialogStateEnum.NONE, 'accountApi.preFlopRaiseHeader', 'accountApi.preFlopRaiseMessage')
  }

  const openWSDModal = () => {
    showDialog(ScreenId, DialogStateEnum.NONE, 'accountApi.wonShowdownHeader', 'accountApi.wonShowdownMessage')
  }

  const openWTSDModal = () => {
    showDialog(ScreenId, DialogStateEnum.NONE, 'accountApi.wentToShowdownHeader', 'accountApi.wentToShowdownMessage')
  }

  const openStealModal = () => {
    showDialog(ScreenId, DialogStateEnum.NONE, 'accountApi.stealHeader', 'accountApi.stealMessage')
  }

  const openCheckRaiseModal = () => {
    showDialog(ScreenId, DialogStateEnum.NONE, 'accountApi.checkRaiseHeader', 'accountApi.checkRaiseMessage')
  }

  const openThreeBetModal = () => {
    showDialog(ScreenId, DialogStateEnum.NONE, 'accountApi.threeBetHeader', 'accountApi.threeBetMessage')
  }

  const openFoldToThreeBetModal = () => {
    showDialog(ScreenId, DialogStateEnum.NONE, 'accountApi.foldToThreeBetHeader', 'accountApi.foldToThreeBetMessage')
  }

  const openCBetModal = () => {
    showDialog(ScreenId, DialogStateEnum.NONE, 'accountApi.cBetHeader', 'accountApi.cBetMessage')
  }

  const openFoldToCModal = () => {
    showDialog(ScreenId, DialogStateEnum.NONE, 'accountApi.foldTocBetHeader', 'accountApi.foldTocBetMessage')
  }

  const BetInfo = [
    {
      progress: `${threeBet}%`,
      text: '3-Bet',
      onInfoIconPress: openThreeBetModal
    },
    {
      progress: `${foldToThreeBet}%`,
      text: 'Fold to 3-Bet',
      onInfoIconPress: openFoldToThreeBetModal
    },
    {
      progress: `${cbet}%`,
      text: 'C-Bet',
      onInfoIconPress: openCBetModal
    },
    {
      progress: `${foldToCbet}%`,
      text: 'Fold to C-Bet',
      onInfoIconPress: openFoldToCModal
    },
  ]

  const statsInfo = [
    [
      { value: totalWinnings, title: 'Total Winnings', img: Cash, isAmount: true },
      { value: tournamentsWon, title: 'Tournaments Won', svg: Medal }
    ],
    [
      { value: tournamentsCashed, title: 'Tournaments Cashed', svg: Trophy },
      { value: tournamentsPlayed, title: 'Tournaments Played', svg: Cup }
    ],
  ]

  return (
    <View style={styles.Container}>
      {(isStatsLoading[ScreenId] || isLoading) ? (
        <LoadProgress visible={true}/>
      ) : (
        <>
          <Filter
            filterKey={'id'}
            selectedFilter={filter[ScreenId]}
            onChange={(item) => { item && setFilter(ScreenId, item.id) }}
            filterList={filters}
          />
          <ScrollView contentContainerStyle={styles.scroll}>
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
                  <Text style={styles.ProgressText}>{steal}%</Text>
                  <InfoIconTextWrapper text={'Steal'} textStyle={styles.StealText} onPress={openStealModal}/>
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
                  <InfoIconTextWrapper text={'Check Raise'} textStyle={styles.StealText} onPress={openCheckRaiseModal}/>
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
                    <InfoIconTextWrapper text={item.text} textStyle={styles.InfoText} onPress={item.onInfoIconPress}/>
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
                          {item.svg ? <Path/> : <CustomImage style={styles.StatusIcon} source={Path}/>}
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
        </>
      )}
    </View>
  )
})

const InfoIconTextWrapper = ({ text, textStyle, onPress, infoIconColor = colors.palette.blue67, align = 'right' }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.CenteredRow}>
      {align === 'left' && <Icon name={'info-icon-big'} color={infoIconColor} size={9} />}
      <Text numberOfLines={1} style={textStyle}>{text}</Text>
      {align === 'right' && <Icon name={'info-icon-big'} color={infoIconColor} size={9} />}
    </TouchableOpacity>
  )
}
