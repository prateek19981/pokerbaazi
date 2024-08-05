import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      justifyContent: 'space-between',
      flex: 1
    },
    TourneyDetailsContainer: {
      marginHorizontal: 16,
    },

    TourneySuccessNoteContainer: {
      marginTop: 16,
      borderRadius: 8,
      backgroundColor: colors.palette.greenED,
      paddingVertical: 16,
      paddingHorizontal: 24,
    },

    TourneySuccessNote: {
      color: colors.palette.grey373,
      textAlign: 'center',
    },

    TourneyCongratsText: {
      color: colors.palette.green22,
      fontFamily: fonts.medium,
    },

    BuyInDetailsContainer: {
      backgroundColor: colors.palette.redFFF,
      borderRadius: 8,
      borderColor: colors.palette.greyF2,
      borderWidth: 1,
      marginTop: 16,
    },

    TourneyBuyIn: {
      paddingVertical: 22,
      paddingHorizontal: 26,
      flexDirection: 'row',
      alignItems: 'center',
    },

    TourneyTickets: {
      paddingVertical: 16,
      paddingHorizontal: 22,
      flexDirection: 'row',
      alignItems: 'center',
    },

    TourneyTicketDetails: {
      marginLeft: 14,
    },

    TourneyTicketsHeading: {
      color: colors.palette.black80,
      marginTop: 6,
    },

    TourneyTicketSourceValue: {
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.semibold,
    },

    TourneyTicketSubHeading: {
      color: colors.palette.black212,
    },

    TourneySeparator: {
      color: colors.palette.greyD0,
    },

    MyWinningsContainer: {
      backgroundColor: colors.palette.greenF9,
      borderRadius: 8,
      borderColor: colors.palette.greyF2,
      borderWidth: 1,
      marginTop: 16,
      paddingVertical: 22,
      paddingHorizontal: 20,
      flexDirection: 'row',
      alignItems: 'center',
    },

    MyWinningDetails: {
      marginLeft: 12,
    },

    BuyInDetails: {
      marginLeft: 18,
    },

    TourneyDetailsValue: {
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.semibold,
    },

    TourneyDetailsHeading: {
      color: colors.palette.black80,
      marginTop: 4,
      fontSize: 12,
      textAlignVertical: 'center',
      flex: 1,
    },

    TourneyDetailsSubHeading: {
      color: colors.palette.black80,
      marginTop: 4,
      fontSize: 11,
    },

    ConfettiLottieContainer: {
      position: 'absolute',
      transform: [{ scale: 2 }],
      zIndex: 1,
      width: '100%',
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
    } as ViewStyle,

    ConfettiLottie: {
      width: '100%',
      height: '100%',
    },

    TourneyItemsGap: {
      width: 8,
    },

    TourneyItemsContainer: {
      marginTop: 16,
      flexDirection: 'row',
      alignItems: 'center',
    },

    TourneyItems: {
      borderRadius: 8,
      borderColor: colors.palette.greyF2,
      borderWidth: 1,
      paddingTop: 4,
      paddingBottom: 8,
      flex: 1,
      alignItems: 'center',
      height: '100%',
    },

    TourneyItemsIcon: {
      marginBottom: 4,
    },

    TotalEntries: {
      backgroundColor: colors.palette.whiteF4,
    },

    MyRank: {
      backgroundColor: colors.palette.blueF4,
    },

    PrizePool: {
      backgroundColor: colors.palette.redFFF,
    },

    MyWinnings: {
      backgroundColor: colors.palette.greenF9,
    },

    TicketContainer: {
      marginTop: 16,
      padding: 5,
    },

    TicketDetailsContainer: {
      paddingHorizontal: 30,
      paddingVertical: 16,
      flexDirection: 'row',
      alignItems: 'center',
    },

    MyWinningsTicket: {
      backgroundColor: colors.palette.greenF9,
      paddingVertical: 6,
      alignItems: 'center',
    },

    RightContainer: {
      flex: 1,
      paddingLeft: 19,
    } as ViewStyle,

    TournamentName: {
      fontFamily: fonts.medium,
      fontSize: 12,
      color: colors.palette.black212,
      marginBottom: 9,
    } as TextStyle,

    TournamentDate: {
      fontFamily: fonts.regular,
      fontSize: 12,
      color: colors.palette.black80,
      marginRight: 8,
    } as TextStyle,

    TournamentTime: {
      fontFamily: fonts.regular,
      lineHeight: 16,
      fontSize: 12,
      color: colors.palette.black2E,
    },

    TournamentRankBadge: {
      position: 'absolute',
      top: -6,
      right: 2,
      flexDirection: 'row',
      alignItems: 'center',
    },

    Date: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    Gradient: {
      borderRadius: 4,
      paddingHorizontal: 6,
      paddingVertical: 2,
    },

    MarginTop: {
      marginTop: -7,
    },

    TransactionStatusBreakupContainer: {
      marginHorizontal: 16,
    },

    StatusTextStyle: {
      fontSize: 14,
      marginVertical: 8,
    },

    LeaderBoardDetailsContainer: {
      marginHorizontal: 16,
      marginBottom: 8,
    },

    LBSubDetailsContainer: {
      marginTop: 8,
      flexDirection: 'row',
      alignItems: 'center',
    },

    LBSubItems: {
      paddingHorizontal: 12,
      paddingVertical: 16,
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      height: '100%',
      borderRadius: 8,
      borderColor: colors.palette.greyF2,
      borderWidth: 1,
    },

    LBSubItemDetails: {
      marginLeft: 4,
    },

    LBMoneyIcon: {
      marginTop: 4,
      marginBottom: 8,
    },

    LBCoinsIcon: {
      marginTop: 12,
      marginBottom: 13,
    },

    LBDateContainer: {
      borderRadius: 54,
      marginHorizontal: 32,
      backgroundColor: colors.palette.greyF2,
      paddingVertical: 8,
      marginBottom: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },

    LBDateText: {
      color: colors.palette.grey373,
      fontSize: 10,
      fontFamily: fonts.medium,
    },

    LBClockIcon: {
      width: 20,
      height: 20,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.palette.blue427,
      borderRadius: 10,
    },
    BottomCTAContainer: {
      paddingHorizontal: 8,
      paddingTop: 16,
      paddingBottom: 50,
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      borderRadius: 0
    },
    InvoiceButton: {
      flex: 1,
      borderColor: colors.palette.blue67,
      borderWidth: 1,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 8,
      minHeight: 48
    },
    RepeatButton: {
      flex: 1,
      backgroundColor: colors.palette.blue67,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 16,
      minHeight: 48
    },
    Gap: {
      width: 16
    },
    InvoiceText: {
      color: colors.palette.blue67,
      fontSize: 16,
      fontFamily: fonts.medium
    },
    RepeatText: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.medium
    },
    LBStaticText: {
      fontSize: 10,
      color: colors.palette.grey373,
      paddingLeft: 2,
    },
    LBItemContainer: {
      flex: 1,
      paddingTop: 17,
      paddingBottom: 13,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      justifyContent: 'space-between',
    },
    JustifyRight: {
      flexDirection: 'row',
      alignItems: 'center',
      marginLeft: 8
    },
    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    LBBlindsIcon: {
      width: 14,
      height: 14
    },
    LBTitle: {
      textTransform: 'capitalize',
      marginLeft: 4,
      color: colors.palette.black212,
      fontSize: 12,
    },
    DottedLine: {
      color: colors.palette.greyD0,
      marginTop: -7,
      opacity: 0.5,
      marginHorizontal: 16,
    },
    GameTypeBadge: {
      minWidth: 64,
      height: 20,
      borderRadius: 2,
      overflow: 'hidden',
      elevation: 1000,
      alignItems: 'center',
      justifyContent: 'center'
    } as ViewStyle,
  
    GameTypeBadgeSuperHoldem: {
      minWidth: 84,
    } as ViewStyle,
  
    GameTypeBadgeText: {
      lineHeight: 15,
      textAlign: 'center',
      color: colors.palette.white,
      fontSize: 10,
      fontFamily: fonts.medium,
      textTransform: 'uppercase'
    } as TextStyle,
    DottedLineRelative: {
      position: 'absolute',
      top: 15,
      zIndex: -1,
      marginHorizontal: 0,
    }

  })
