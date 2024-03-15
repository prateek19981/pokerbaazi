import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { IMAGE_ASPECT_RATIO } from '@constants'

export const styles = StyleSheet.create({
  SingleMediaContainer: {
    width: '100%',
    aspectRatio: 1 / IMAGE_ASPECT_RATIO,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden'
  },

  PaginationDotStyle: {
    marginBottom: 8,
    marginTop: 8,
  },

  CardImageContainer: {
    width: '100%',
    aspectRatio: 8 / 3,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    overflow: 'hidden'

  },

  CardImageRoundContainer: {
    width: '100%',
    aspectRatio: 8 / 3,
    borderRadius: 16,
    overflow: 'hidden'
  },

  CardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  CarouselContainer: {
    flex: 1,
    alignItems: "center",
    width: '100%',
    overflow: 'hidden'
  },

  CarouselItemRead: {
    flex: 1,
    width: Device.screenWidth - 32,
    borderColor: colors.palette.greyE9E,
    borderWidth: 1,
    borderRadius: 16,
    marginLeft: 16,
    backgroundColor: colors.palette.white
  },

  CarouselItemUnead: {
    flex: 1,
    width: Device.screenWidth - 32,
    borderColor: colors.palette.lightOrange32,
    borderWidth: 1,
    borderRadius: 16,
    backgroundColor: colors.palette.white,
    marginLeft: 16,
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

  TitleMessageContainer: {
    padding: 16,
    paddingRight: 0,
    width: '100%',
  },

  DetailsContainer: {
    width: '100%',
    flexDirection: 'row',
    padding: 16,
    paddingRight: 0,
  },

  TitleDateContainer: {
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
})
