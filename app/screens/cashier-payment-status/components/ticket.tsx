import React from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomLinearGradient, CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { images, DATE_FORMAT, getFormattedDateInUTC } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './ticket.styles'
import { SVGS, getImage } from '@assets'

interface TicketProps {
  name: string
  time: string | number
  serverId: string
  serverUrl: string
  tourneyId: any
  isNGE?: boolean
  displayEndTime: string
  endDate?: string
  containerStyle?: StyleProp<ViewStyle>
  onClick?: FunctionType
  ticketRedirection?: FunctionType
  lobbyName?: string
}

export const Ticket: React.FunctionComponent<TicketProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { name, time, serverId, serverUrl, tourneyId, containerStyle = {}, onClick = () => {}, ticketRedirection, endDate, isNGE = false, lobbyName = '' } = props
  const navigation = useNavigation()
  const date = new Date(time)
  const gradient = isDark ? [colors.palette.grey81, colors.palette.grey81] : [colors.palette.lighterGrey, colors.palette.offWhite]

  const onTicketPressNavigate = () => {
    if (ticketRedirection) {
      ticketRedirection?.({
        tourney: {
          tourneyId,
          serverId,
          serverUrl,
          tourneyName: name,
          isNGE,
          lobbyName
        },
        endDate
      })
      return
    }
    if ((serverUrl && serverId && name && tourneyId) || (isNGE && tourneyId && lobbyName)) {
      onClick()
      navigation.navigate('HomeTourneyDetails', {
        tourney: {
          lobbyName,
          tourneyId,
          serverId,
          serverUrl,
          tourneyName: name,
          isNGE
        }
      })
    }
  }

  return (
    <CustomTouchableOpacity onPress={onTicketPressNavigate}>
      <CustomImageBackground source = {isDark ? getImage('tourney_item_background_dark') : getImage('tourney_item_background')} resizeMode={'stretch'} style={[styles.TicketContainer, containerStyle]}>
        <View style={styles.Rectangle}>
          {isDark ? <SVGS.TicketIconDark height={40} width={40} /> : <SVGS.TournamentTicketIcon height={40} width={40}/>}
          <View style={styles.RightContainer}>
            <CustomText style={styles.TournamentName} numberOfLines={1}>{name}</CustomText>
            <View style={styles.Date}>
              <CustomText style={styles.TournamentDate}>{getFormattedDateInUTC(date, DATE_FORMAT.DD_MMM_YYYY, true)}</CustomText>
              <CustomLinearGradient
                colors={gradient}
                style={styles.Gradient}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
              >
                <CustomText style={styles.TournamentTime}>
                  {getFormattedDateInUTC(date, DATE_FORMAT.HH + ':' + DATE_FORMAT.MM, true)}
                </CustomText>
              </CustomLinearGradient>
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
