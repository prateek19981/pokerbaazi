import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  CardContainerRead: {
    alignSelf: 'center',
    borderColor: colors.palette.greyE9E,
    borderWidth: 1,
    borderRadius: 16,
    marginTop: 10,
    width: Device.windowWidth - 32,
  },

  CardContainerUnread: {
    alignSelf: 'center',
    borderColor: colors.palette.lightOrange32,
    borderWidth: 1,
    borderRadius: 16,
    marginTop: 10,
    width: Device.windowWidth - 32,
  },

  UnreadDot: {
    height: 6,
    width: 6,
    borderRadius: 3,
    backgroundColor: colors.palette.orange15,
    position: 'absolute',
    left: -11,
    top: 8,
  },

  DetailsContainer: {
    width: '100%',
    flexDirection: 'row',
    padding: 16,
    paddingRight: 0,
  },

  TitleMessageContainer: {
    flex: 1,
  },

  TitleDateContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },

  CardTitle: {
    flex: 1,
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.black212,
  },

  CardContent: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 18,
    paddingRight: 16,
    color: colors.palette.black80,
  },

  DateContainer: {
    alignSelf: 'flex-start',
    padding: 3,
    paddingLeft: 9,
    marginLeft: 8,
    backgroundColor: colors.palette.greyF5,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },

  DateText: {
    fontSize: 8,
    fontFamily: fonts.regular,
    lineHeight: 10,
  },

  LinksGroupContainer: {
    flexDirection: 'row',
    width: '100%',
    overflow: 'hidden',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
})
