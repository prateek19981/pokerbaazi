import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  ShadowWrapper: {
    marginHorizontal: 16,
    marginVertical: 8,
  } as ViewStyle,

  UserInfoContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    overflow: 'visible',
    paddingRight: 15,
    borderRadius: 6,
  } as ViewStyle,

  FeaturedContainer: { paddingTop: 20, borderWidth: 1, borderColor: colors.palette.yellow12 },

  FeaturedCardHeaderText: {
    fontSize: 14,
    color: colors.palette.black933,
    textShadowColor: colors.palette.yellow12,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 1,
  },

  FeaturedCardText: {
    textShadowColor: colors.palette.yellow12,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 1,
  },

  FeaturedCardTimeText: {
    textShadowColor: colors.palette.yellow12,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 3,
  },

  FeaturedTimeContainer: {
    borderWidth: 1,
    borderColor: colors.palette.yellow12,
    borderRadius: 5,
  },

  ContentIconPosition: {
    top: 0,
  },

  SpecialText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey9E
  },

  ContentPadding: {
    paddingHorizontal: 13,
  } as ViewStyle,

  ContentPosition: {
    justifyContent: 'space-between',
  } as ViewStyle,

  ContentLineHeight: {
    lineHeight: 16,
  } as ViewStyle,

  BuyInWrapper: {
    marginRight: 30,
  } as ViewStyle,

  MainContent: {
    height: '100%',
    width: '68%',
    justifyContent: 'space-between',
  },

  MainContentFeatured: {
    height: 58,
    width: '68%',
    justifyContent: 'space-between'
  },

  ContentHeader: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.black27,
    width: '125%',
  } as ViewStyle,

  ContentContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  BuyInContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
  } as ViewStyle,

  BuyIn: {
    marginRight: 8,
  } as ViewStyle,

  RibbonIcon: {
    width: 34,
    height: 34,
  } as ImageStyle,

  ContentIcon: {
    position: 'absolute',
    top: 8,
    left: 0,
    opacity: 0.9,
    width: 16,
    height: 16,
  },

  ContentValue: {
    paddingLeft: 20,
    fontSize: 14,
    lineHeight: 32,
    fontFamily: fonts.regular,
    color: colors.palette.grey50,
  } as TextStyle,

  ContentText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.grey50,
  } as TextStyle,

  BuyInValue: {
    color: colors.palette.black24,
    fontSize: 13,
    fontFamily: fonts.medium,
  } as TextStyle,

  TimeContent: {
    height: 40,
    paddingTop: 10,
  },

  CurrentDate: {
    color: colors.palette.grey70,
    fontSize: 12,
    textAlign: 'center',
  } as ViewStyle,

  CurrentTimeGradient: {} as ViewStyle,

  CurrentTime: {
    color: colors.palette.black24,
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 20,
    textAlign: 'center',
  } as TextStyle,

  GameTypeBadge: {
    position: 'absolute',
    top: 0,
    left: -15,
    zIndex: 2,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  RibbonLowerPaddings: {
    position: 'absolute',
    top: 11,
    left: 9,
  },

  FeaturedText: {
    lineHeight: 8,
    marginLeft: 25,
    color: colors.palette.greyF2,
    fontSize: 8,
    fontFamily: fonts.medium,
  } as TextStyle,

  Ribbon: {
    position: 'absolute',
    top: 11,
    left: -8,
  },

  RibbonShadow: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.4,
    shadowRadius: 2,

    // elevation: 4,
  }
})
