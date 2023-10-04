import React from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { images, DATE_FORMAT, getFormattedDateInUTC } from '@utils'
import { useTheme } from '@theme'

import TicketIcon from '../assets/tournament-icon.svg'
import TicketIconDark from '../assets/tournament-icon-dark.svg'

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
  const gradient = isDark ? [colors.palette.grey81, colors.palette.grey81] : [colors.palette.lighterGrey, colors.palette.offWhite]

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
    <CustomImageBackground source = {isDark ? images.tourney_item_background_dark : images.tourney_item_background} resizeMode={'stretch'} style={[styles.TicketContainer, containerStyle]}>
      <View style={styles.Rectangle}>
        {isDark ? <TicketIconDark height={40} width={40} /> : <TicketIcon height={40} width={40}/>}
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
        <Icon name={'more-arrow'} size={12} color={isDark ? colors.palette.greyF2 : colors.palette.black}/>
      </View>
      <View style={styles.BottomPanel}>
        <CustomImage source={images.tick_circle} style={styles.TickIcon}/>
        <CustomText style={styles.BottomText}>Registered for Tournament</CustomText>
      </View>
    </CustomImageBackground>
    </CustomTouchableOpacity>
  )
}
