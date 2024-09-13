import React, { FC, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, ImageStyle, StyleProp, TextStyle, View, ViewStyle } from 'react-native'
import ViewShot from 'react-native-view-shot'

import { convertNumberToCommasKLC, delay, getPercentage, DATE_FORMAT, formatDate, addCommasToNumber } from '@utils'
import { getAvatarIcon, getAvatarImage, getImage, SVGS } from '@assets'
import { ESkillScorePlayerType } from '@constants'
import { UserCareerStatsData } from '@services'
import { darkColors, useTheme } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'

import { CustomFastText, CustomImage, CustomImageBackground, CustomShadowedView, CustomTouchableOpacity } from '../custom-native-components'
import { PokerModalWinnerPopupUtils } from '../../screens/poker-tables/poker-modals/poker-modal-winner-popup/poker-modal-winner-popup.utils'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { onPressSkillScoreInfo } from '../skill-score-info-popup'
import { AppLogo } from '../app-logo'
import { SkillScore } from '../skill-score'

import { makeStyles } from './skill-card.styles'

const statsDataTemplate = [
  { key: 'totalWinnings', title: 'WINNINGS', isKLC: true, isCurrency: true },
  { key: 'biggestScore', title: 'BIGGEST SCORE', isKLC: true, isCurrency: true },
  { key: 'tournamentsPlayed', title: 'PLAYED', isComma: true },
  { key: 'tournamentsCashed', title: 'CASHED', isComma: true, isPercent: true, percentBaseKey: 'tournamentsPlayed' },
  { key: 'finalTables', title: 'FINAL TABLE', isComma: true },
  { key: 'tournamentsWon', title: 'WON', isComma: true },
  { key: 'regDate', title: 'PLAYING SINCE', dateFormat: DATE_FORMAT.MMM_YY },
  { key: 'location', title: 'STATE', isState: true }
]

interface ISkillCardAvatarProps {
  isForceDark: boolean
  avatarId: number
  isLoading: boolean
}

const SkillCardAvatar: FC<ISkillCardAvatarProps> = (props) => {

  const { isForceDark, avatarId, isLoading } = props

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? darkColors : colors
  const styles = makeStyles(styleColors, isDark)

  return (
    <>
      <CustomImage source={getImage('skill_card_user_bg')} style={styles.UserAvatarBackground} />
      <CustomLinearGradient
        style={styles.AvatarRing}
        colors={[colors.palette.black00, colors.palette.grey9E, colors.palette.black00]}
        useAngle={true}
        angle={-60}
      >
        {isLoading
          ? (
            <ActivityIndicator size={'small'} color={colors.palette.blue04} />
          )
          : (
            <CustomImage source={getAvatarImage(getAvatarIcon(avatarId))} style={styles.UserAvatar} />
          )}
      </CustomLinearGradient>
    </>
  )
}

interface IStatsHeaderProps {
  username: string
  selfUsername: string
  isSelf: boolean
  styles: {
    VersusImage: ImageStyle
    UserNameContainer: ViewStyle
    UserNameText: TextStyle
    UserNameTextSelf: TextStyle
    UserNameTextSelfCenter: TextStyle
  }
}

const StatsHeader: FC<IStatsHeaderProps> = ({ username, selfUsername, isSelf, styles }) => (
  <View style={styles.UserNameContainer}>
    {isSelf
      ? null
      : (
        <>
          <CustomFastText style={styles.UserNameText} numberOfLines={1}>{username}</CustomFastText>
          <CustomImage source={getImage('skill_card_versus_icon')} style={styles.VersusImage} />
        </>
      )}
    <CustomFastText style={isSelf ? styles.UserNameTextSelfCenter : styles.UserNameTextSelf} numberOfLines={1}>{selfUsername}</CustomFastText>
  </View>
)

interface IStatsItemsProps {
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  isSelf: boolean
  styles: {
    VersusValueContainer: ViewStyle
    VersusStatItemContainer: ImageStyle
    VersusData: TextStyle
    VersusDataPercent: TextStyle
    VersusStatsLabelBackground: ImageStyle
    VersusStatsLabel: TextStyle
    VersusValueSelfContainer: ViewStyle
    VersusStatsLabelBackgroundSVG: ViewStyle
  }
}

const StatsItems: FC<IStatsItemsProps> = ({ isSelf, styles, careerData, selfCareerData }) => {

  const store =  useStores()

  const statsData = useMemo(
    () =>
      statsDataTemplate.map((data) => {
        let valueFormatted = careerData[data.key]
        let selfValueFormatted = selfCareerData[data.key]

        if (data.isComma || data.isKLC) {
          if (data.isKLC) {
            valueFormatted = convertNumberToCommasKLC(valueFormatted)
            selfValueFormatted = convertNumberToCommasKLC(selfValueFormatted)
          } else {
            valueFormatted = addCommasToNumber(valueFormatted)
            selfValueFormatted = addCommasToNumber(selfValueFormatted)
          }
        }

        if (data.isKLC) {
          valueFormatted = convertNumberToCommasKLC(valueFormatted)
          selfValueFormatted = convertNumberToCommasKLC(selfValueFormatted)
        }

        if (data.isCurrency) {
          valueFormatted = `${translate('common.rupee')}${valueFormatted}`
          selfValueFormatted = `${translate('common.rupee')}${selfValueFormatted}`
        }

        if (data.dateFormat) {
          valueFormatted = formatDate(valueFormatted, data.dateFormat).replace(' ', '\'')
          selfValueFormatted = formatDate(selfValueFormatted, data.dateFormat).replace(' ', '\'')
        }

        if (data.isState) {
          valueFormatted = store.AppStaticConfigStore.statesConfig[valueFormatted?.toLowerCase()] || valueFormatted
          selfValueFormatted = store.AppStaticConfigStore.statesConfig[selfValueFormatted?.toLowerCase()] || selfValueFormatted
        }

        return {
          ...data,
          percentValue: data.isPercent ? getPercentage(careerData[data.key], careerData[data.percentBaseKey]) + '%' : '',
          selfPercentValue: data.isPercent ? getPercentage(selfCareerData[data.key], selfCareerData[data.percentBaseKey]) + '%' : '',
          value: careerData[data.key],
          selfValue: selfCareerData[data.key],
          valueFormatted: careerData[data.key] ? valueFormatted : '-',
          selfValueFormatted: selfCareerData[data.key] ? selfValueFormatted : '-'
        }
      }),
    [isSelf, careerData, selfCareerData, selfCareerData]
  )

  return (
    statsData.map((statsItem) => (
      <CustomImageBackground key={statsItem.key} source={getImage(isSelf ? 'skill_card_stats_item_bg_single' : 'skill_card_stats_item_bg_multi')} style={styles.VersusStatItemContainer}>
        {isSelf
          ? null
          : (
            <View style={styles.VersusValueContainer}>
              <CustomFastText style={styles.VersusData} numberOfLines={1}>{statsItem.valueFormatted}</CustomFastText>
              {statsItem.isPercent && statsItem.value
                ? (
                  <CustomFastText style={styles.VersusDataPercent}>{`(${statsItem.percentValue})`}</CustomFastText>
                )
                : null}
            </View>
          )}

        <View style={styles.VersusStatsLabelBackground}>
          <SVGS.BackgroundBlue style={styles.VersusStatsLabelBackgroundSVG} height={styles.VersusStatsLabelBackground.height} width={styles.VersusStatsLabelBackground.width} />
          <CustomFastText style={styles.VersusStatsLabel}>{statsItem.title}</CustomFastText>
        </View>

        <View style={styles.VersusValueSelfContainer}>
          <CustomFastText style={styles.VersusData} numberOfLines={1}>{statsItem.selfValueFormatted}</CustomFastText>
          {statsItem.isPercent && statsItem.selfValue
            ? (
              <CustomFastText style={styles.VersusDataPercent}>{`(${statsItem.selfPercentValue})`}</CustomFastText>
            )
            : null}
        </View>
      </CustomImageBackground>
    ))
  )
}

export interface ISkillCardProps {
  isSelf: boolean
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  containerStyle?: StyleProp<ViewStyle>
  isForceDark?: boolean
  isLoading?: boolean
}

export const SkillCard: FC<ISkillCardProps> = (props) => {
  const { isSelf, careerData, selfCareerData, containerStyle, isForceDark = false, isLoading = false } = props

  const store = useStores()
  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? darkColors : colors
  const styles = makeStyles(styleColors, isDark)

  const viewShotRef = useRef<ViewShot>(null)
  const [isCapturingViewShot, setIsCapturingViewShot] = useState<boolean>(false)

  const onSharePress = useRef(async () => {
    setIsCapturingViewShot(true)
    await delay(200)
    await PokerModalWinnerPopupUtils.share('PokerBaazi Skill Card', viewShotRef)
    setIsCapturingViewShot(false)
  }).current

  const onDownloadPress = useRef(async () => {
    setIsCapturingViewShot(true)
    await delay(200)
    await PokerModalWinnerPopupUtils.download(viewShotRef, 'PokerBaazi Skill Card')
    setIsCapturingViewShot(false)
  }).current

  return (
    <CustomShadowedView style={[styles.StatsVersusContainerOuter, containerStyle]}>
      <ViewShot ref={viewShotRef}>
        <View style={styles.StatsVersusContainerInner}>
          <CustomImageBackground source={getImage('skill_card_bg')} resizeMode={'stretch'}>
            <View style={isSelf ? styles.VersusDataHeaderSelfColumn : styles.VersusAvatarContainer}>
              {
                isSelf
                  ? null
                  : (
                    <View style={styles.VersusDataHeaderColumn}>
                      <SkillCardAvatar isForceDark={isForceDark} avatarId={Number(careerData.image)} isLoading={isLoading} />
                    </View>
                  )
              }
              <View style={styles.VersusDataHeaderColumn}>
                <SkillCardAvatar isForceDark={isForceDark} avatarId={Number(store.AuthStore.avatarId)} isLoading={isLoading} />
              </View>
              {
                isSelf
                  ? (
                    <CustomTouchableOpacity onPress={() => onPressSkillScoreInfo(isDark)} style={styles.VersusLabelColumnSkillScoreSingleContainer}>
                      <CustomImageBackground source={getImage('skill_score_label_single_bg')} style={styles.VersusLabelColumnSkillScoreSingleImageBg}>
                        <CustomFastText style={styles.VersusLabelSkillScore} ellipsizeMode={'tail'}>{'SKILL SCORE'}</CustomFastText>
                        <View style={styles.QuestionContainer}><CustomFastText style={styles.QuestionText}>?</CustomFastText></View>
                      </CustomImageBackground>
                    </CustomTouchableOpacity>
                  )
                  : null
              }
              <View style={styles.VersusSkillScoreContainer}>
                {isSelf
                  ? null
                  : (
                    <View style={styles.VersusSkillScoreHeaderColumn}>
                      <SkillScore isLoading={isLoading} skillScore={careerData.skillScore} playerType={ESkillScorePlayerType.GENERIC} />
                    </View>
                  )}
                <View style={[styles.VersusSkillScoreHeaderColumn, isSelf && styles.VersusSkillScoreSelfHeaderColumn]}>
                  <SkillScore isLoading={isLoading} skillScore={selfCareerData.skillScore} playerType={ESkillScorePlayerType.GENERIC} />
                  {isSelf ? null :  <CustomImage source={getImage('you_tag_blue')} style={styles.YouTag}/>}
                </View>
                {isSelf
                  ? null
                  : (
                    <CustomTouchableOpacity style={styles.VersusLabelColumnSkillScore} onPress={() => onPressSkillScoreInfo(isDark)}>
                      <CustomImageBackground
                        source={getImage('skill_score_label_multi_bg')}
                        style={styles.VersusLabelColumnSkillScoreImageBg}
                        resizeMode={'contain'}
                      >
                        <CustomFastText style={styles.VersusLabelSkillScore} ellipsizeMode={'tail'}>{'SKILL SCORE'}</CustomFastText>
                        <View style={styles.QuestionContainer}><CustomFastText style={styles.QuestionText}>?</CustomFastText></View>
                      </CustomImageBackground>
                    </CustomTouchableOpacity>
                  )}
              </View>
            </View>
            <CustomImageBackground source={getImage('skill_card_stats_bg')} style={styles.VersusStatContainer} resizeMode={'stretch'}>
              <StatsHeader username={careerData.userName} selfUsername={selfCareerData.userName} isSelf={isSelf} styles={styles} />
              <StatsItems careerData={careerData} selfCareerData={selfCareerData} isSelf={isSelf} styles={styles}/>
            </CustomImageBackground>
          </CustomImageBackground>
        </View>

        {isCapturingViewShot
          ? (
            <View style={styles.AppLogoContainer}>
              <AppLogo pbIcon={'white'} showSubTitle={false} logoStyle={styles.LogoStyle} />
            </View>
          )
          : (
            <View style={styles.ShareContainer}>
              <CustomTouchableOpacity style={styles.DownloadShareIconContainer} onPress={onDownloadPress}>
                <CustomImage source={getImage('download_blue')} style={styles.HeaderIcon}/>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity style={styles.DownloadShareIconContainer} onPress={onSharePress}>
                <CustomImage source={getImage('share_blue')} style={styles.HeaderIcon}/>
              </CustomTouchableOpacity>
            </View>
          )}
      </ViewShot>
    </CustomShadowedView>
  )
}
