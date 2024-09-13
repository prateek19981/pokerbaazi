import { SVGS } from '@assets'

import { CustomFastText } from '@components'
import { useStores } from '@models'
import { UserCareerStatsData } from '@services'
import { useTheme } from '@theme'
import { DATE_FORMAT, formatDate } from '@utils'
import React, { memo, useMemo } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { makeStyles } from './header.styles'

export interface IHeaderProps {
  careerData: UserCareerStatsData
  isCareerDataLoading: boolean
  userName: string
  userId: number
}

const HeaderComponent: React.FunctionComponent<IHeaderProps> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()

  const { userName, userId, careerData, isCareerDataLoading } = props

  const mobile = useMemo(() => {
    if (userId === store.AuthStore.userId && store.UserStore.personalInformation?.mobile) {
      return store.UserStore.personalInformation?.mobile
    }
    return careerData.mobile
  }, [userId, careerData, isCareerDataLoading])

  return (
    <View style={styles.HeaderContainer}>
      <View style={styles.HeaderRow}>
        <CustomFastText style={styles.UserName}>{userName}</CustomFastText>
        <View style={styles.PhoneNoContainer}>
          <SVGS.MobileFilledWhite />
          {isCareerDataLoading
            ? <ActivityIndicator color={colors.palette.white} style={styles.LoadingDetails}/>
            : <CustomFastText style={styles.PhoneNo}>{mobile || '99xxxxxx71'}</CustomFastText>
          }
        </View>
      </View>
      <View style={styles.HeaderRow}>
        <View style={styles.LocationContainer}>
          <SVGS.LocationFilledWhite />
          {isCareerDataLoading
            ? <ActivityIndicator color={colors.palette.white} style={styles.LoadingDetails}/>
            : <CustomFastText style={styles.Location}>{careerData.location || '-'}</CustomFastText>
          }
        </View>
        <View style={styles.PlayingStatusContainer}>
          <SVGS.ClockFilledWhite />
          {isCareerDataLoading
            ? <ActivityIndicator color={colors.palette.white} style={styles.LoadingDetails}/>
            : <CustomFastText style={styles.PlayingStatus}>{`Playing Since ${formatDate(careerData.regDate, DATE_FORMAT.MMM_YYYY)}`}</CustomFastText>
          }
        </View>
      </View>
    </View>
  )
}

export const Header = memo(HeaderComponent)
