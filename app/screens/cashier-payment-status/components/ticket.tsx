import React from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { images, DATE_FORMAT, getFormattedDateInUTC } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import TicketIcon from '../assets/tab-satellite.svg'

import { makeStyles } from './ticket.styles'

interface TicketProps {
  name: string
  time: string | number
  serverId: string
  serverUrl:string
  tourneyId: any
  containerStyle?: StyleProp<ViewStyle>
  onClick?: FunctionType
}

export const Ticket: React.FunctionComponent<TicketProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { name, time, serverId, serverUrl, tourneyId, containerStyle = {}, onClick = () => {} } = props
  const navigation = useNavigation()
  const date = new Date(time)
  const gradient = [colors.palette.lighterGrey, colors.palette.offWhite]

  const onTicketPressNavigate = () => {
    if (serverUrl && serverId && name && tourneyId) {
      onClick()
      navigation.navigate('HomeTourneyDetails', {
        tourney: {
          tourneyId,
          serverId,
          serverUrl,
          tourneyName: name,
        },
      })
    }
  }

  return (
    <CustomTouchableOpacity onPress={onTicketPressNavigate}>
    <View style={[styles.TicketContainer, containerStyle]}>
      <View style={styles.Rectangle}>
        <LinearGradient
          style={styles.leftCircle}
          colors={isDark ? [colors.palette.black] : [colors.palette.white, colors.palette.grey4E4, colors.palette.grey4E4]}
          start={{ x: 0, y: 0.4 }}
          end={{ x: 1, y: 0 }}
        />
        <TicketIcon height={35} width={35}/>
        <View style={styles.RightContainer}>
          <CustomText style={styles.TournamentName} numberOfLines={1}>{name}</CustomText>
          <View style={styles.Date}>
            <CustomText style={styles.TournamentDate}>{getFormattedDateInUTC(date, DATE_FORMAT.DD_MMM_YYYY, true)}</CustomText>
            <LinearGradient
              colors={gradient}
              style={styles.Gradient}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
            >
              <CustomText style={styles.TournamentTime}>
                {getFormattedDateInUTC(date, DATE_FORMAT.HH + ':' + DATE_FORMAT.MM, true)}
              </CustomText>
            </LinearGradient>
          </View>
        </View>
        <Icon name={'more-arrow'} size={12} color={colors.palette.black}/>
        <LinearGradient
          style={styles.rightCircle}
          colors={isDark ? [colors.palette.black] : [colors.palette.grey4E4, colors.palette.white, colors.palette.white]}
          start={{ x: 0, y: 0.6 }}
          end={{ x: 1, y: 1 }}
        />
      </View>
      <View style={styles.BottomPanel}>
        <CustomImage source={images.tick_circle} style={styles.TickIcon}/>
        <CustomText style={styles.BottomText}>Registered for Tournament</CustomText>
      </View>
    </View>
    </CustomTouchableOpacity>
  )
}
