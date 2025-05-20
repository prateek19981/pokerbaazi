import React, { FC } from 'react'
import { IPSLQualifier } from '@models'
import { CustomImageBackground, CustomText, CustomView, PSLQualifierStatusBadge, CustomTouchableOpacity, PSLTimeLabel, CustomPressable } from '@components'
import { styles } from '../psl-home.styles'
import { getImage } from '@assets'
import { getPSLMappedStatus, PSL_QUALIFIER_STATUS } from '../../../components/psl-qualifier-widget/helpers'
import moment from 'moment'
import { colors } from '@theme'
import LinearGradient from 'react-native-linear-gradient'

interface QualifierItemProps {
  item: IPSLQualifier
  isCurrent: boolean
  isDisabled?: boolean
  regStartTimeStamp?: number
  onTourneyPress: () => void
}

interface QualifierItemTimeProps {
  item: IPSLQualifier
  regStartTimeStamp?: number
}

const LGColors = ['#B2CFEF15', '#B2CFEF6a', '#BFD5F2DD']
const LGLocation = [0.3, 0.8, 1]
const TIME_SENSTIVE_TOURNEY_STATUS = ['REGISTERING', 'LATE_REG']

const QualifierItemTime: FC<QualifierItemTimeProps> = ({ item, regStartTimeStamp }) => {
  const { status, startTime, lateRegEndTime } = item ?? {}
  const showCountdownToStart = regStartTimeStamp && status === 'ANNOUNCED'

  if (!showCountdownToStart && !TIME_SENSTIVE_TOURNEY_STATUS.includes(item?.status)) return <CustomView style={styles.QualifierItemTimeContainerSpace}/>

  const inLateReg = status === 'LATE_REG'
  const timeTextColor = inLateReg ? colors.palette.redC16 : colors.palette.grey5B5
  const timePrefixText = inLateReg ? 'Late Reg. ends in' : showCountdownToStart ? 'Registration will start in' : 'Registration ends in'

  const ItemContainer = inLateReg ? LinearGradient : CustomView

  if (inLateReg && Date.now() > lateRegEndTime) return <CustomView style={styles.QualifierItemTimeContainerSpace}/>

  return (
    <ItemContainer
      colors={LGColors}
      style={[styles.QualifierItemTimeContainer, !inLateReg && styles.QualifierItemTimeBgView]}
      useAngle
      angle={90}
      locations={LGLocation}
    >
      <CustomText style={styles.QualifierItemTimePrefix}>{timePrefixText}</CustomText>
      {showCountdownToStart
        ? (
          <PSLTimeLabel
            color={timeTextColor}
            status={status}
            lateRegEndsTimeStamp={0}
            startTimeStamp={regStartTimeStamp}
            timeTextStyle={styles.QualifierItemTimeText}
            timeLabelStyle={styles.QualifierItemTimeLabel}
          />
        )
        : (
          <PSLTimeLabel
            color={timeTextColor}
            startTimeStamp={startTime}
            lateRegEndsTimeStamp={lateRegEndTime}
            status={status}
            timeTextStyle={styles.QualifierItemTimeText}
            timeLabelStyle={styles.QualifierItemTimeLabel}
          />
        )
      }
    </ItemContainer>
  )
}

const ACTIVE_QUALIFIER_STATUS = [PSL_QUALIFIER_STATUS.PLAYING, PSL_QUALIFIER_STATUS.LIVE]

export const QualifierItem: FC<QualifierItemProps> = (props) => {
  const { item, isDisabled, regStartTimeStamp, onTourneyPress } = props
  const status = getPSLMappedStatus(item)
  const itemBg = ACTIVE_QUALIFIER_STATUS.includes(status) ? getImage('psl_qualifier_bg') : null
  const subtitle = moment(item?.startTime).format('D MMM YYYY, HH:MM')

  return (
    <CustomPressable style={styles.QualifierItemWrap} disabled={isDisabled} onPress={onTourneyPress}>
      <CustomImageBackground source={itemBg} imageStyle={styles.QualifierItemBg}>
        <CustomView style={styles.QualifierItem}>
          <CustomView style={styles.QualifierItemTextWrap}>
            <CustomText style={[styles.QualifierItemTitle, isDisabled ? styles.QualifierTextDisabled : null]}>
              {item?.tourneyName}
            </CustomText>
            <CustomText style={[styles.QualifierItemSubTitle, isDisabled ? styles.QualifierTextDisabled : null]}>{subtitle}</CustomText>
          </CustomView>
          <CustomView>
            <PSLQualifierStatusBadge status={status} blackListStatuses={[PSL_QUALIFIER_STATUS.ANNOUNCED]} />
          </CustomView>
        </CustomView>
        <QualifierItemTime item={item} regStartTimeStamp={regStartTimeStamp} />
      </CustomImageBackground>
    </CustomPressable>
  )
}
