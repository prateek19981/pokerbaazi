// import { TextStyle, ViewStyle, ImageStyle, StyleSheet } from 'react-native'
//
// export const lobbyCashGamesModalStyles = StyleSheet.create({
//   Wrapper: {
//     flex: 1,
//     backgroundColor: 'green',
//   } as ViewStyle,
//
//   ModalStyle: {
//     flex: 1
//     // justifyContent: 'flex-end',
//     // margin: 0,
//   } as ViewStyle,
//
//   ModalContainer: {
//     flex: 1,
//     // height: '78%',
//     backgroundColor: '#FFFFFF',
//     // borderTopLeftRadius: 32,
//     // borderTopRightRadius: 32,
//   } as ViewStyle,
//
//   ModalWrapper: {
//     flex: 1,
//     // backgroundColor: 'red'
//   } as ViewStyle,
//
//   TablesTextContainer: {
//     // flex: 1,
//     height: 30,
//     justifyContent: 'center',
//     alignItems: 'center',
//   } as ViewStyle,
//
//   TablesText: {
//     fontFamily: 'FiraSans-Regular',
//     color: '#242424',
//     fontSize: 12,
//     fontStyle: 'italic',
//   } as TextStyle,
//
//   Gradient: {
//     // backgroundColor: 'red',
//     height: 20,
//     zIndex: 100,
//     position: 'absolute',
//     top: 0,
//     right: 0,
//     bottom: 0,
//     left: 0,
//   } as ViewStyle,
//
//   CloseButtonContainer: {
//     backgroundColor: '#9D9D9D',
//     height: 4,
//     width: 32,
//     borderRadius: 5,
//     margin: 6,
//     alignSelf: 'center',
//   } as ViewStyle,
//
//   CloseHandleContainer: {
//     backgroundColor: '#9D9D9D',
//     height: 4,
//     width: 32,
//     borderRadius: 5,
//     alignSelf: 'center',
//   } as ViewStyle,
//
//   // Header  Styles
//   GameVariantBadge: {
//     minWidth: 64,
//     height: 20,
//     position: 'absolute',
//     left: 30,
//     top: -8,
//     borderRadius: 2,
//     overflow: 'hidden',
//   } as ViewStyle,
//
//   ModalHeaderContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 23,
//     marginHorizontal: 35,
//     height: 55,
//   } as ViewStyle,
//
//   GameVariantGradient: {
//     position: 'absolute',
//     width: 'auto',
//     height: 'auto',
//     top: 0,
//     right: 0,
//     bottom: 0,
//     left: 0,
//   } as ViewStyle,
//
//   ModalHeaderContent: {
//     justifyContent: 'center',
//   } as ViewStyle,
//
//   ModalHeaderContentValues: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 5,
//   } as ViewStyle,
//
//   GameVariantContent: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontFamily: 'FiraSans-Medium',
//     lineHeight: 19,
//     textAlign: 'center',
//   } as TextStyle,
//
//   Content1: {
//     flex: 1,
//     justifyContent: 'center',
//   } as ViewStyle,
//
//   Content2: {
//     flex: 1,
//     justifyContent: 'center',
//   } as ViewStyle,
//
//   Content3: {
//     flex: 1,
//     justifyContent: 'center',
//     marginLeft: 16,
//   } as ViewStyle,
//
//   ContentIcon: {
//     width: 16,
//     height: 16,
//   } as ImageStyle,
//
//   ContentValue: {
//     fontSize: 16,
//     fontFamily: 'FiraSans-Medium',
//     marginLeft: 4,
//     color: '#272933',
//   } as TextStyle,
//
//   ContentText: {
//     fontSize: 10,
//     fontFamily: 'FiraSans-Regular',
//     color: '#9A9A9A',
//     // Applied because the svg images have white borders
//     marginLeft: 3,
//   } as TextStyle,
//
//   // Filter buttons  Styles
//
//   FilterButtonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     height: 65,
//   } as ViewStyle,
//
//   ButtonContainer: {
//     justifyContent: 'center',
//     marginHorizontal: 10,
//   } as ViewStyle,
//
//   ButtonBackground: {
//     borderRadius: 7,
//     overflow: 'hidden',
//     backgroundColor: '#FFFFFF',
//   } as ViewStyle,
//
//   ButtonBackgroundChecked: {
//     backgroundColor: '#2F96F7',
//   } as ViewStyle,
//
//   ButtonBorder: {
//     borderWidth: 1,
//     borderRadius: 6.35,
//     borderColor: '#9E9E9E',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 7,
//   } as ViewStyle,
//
//   ButtonBorderChecked: {
//     borderColor: '#041B67',
//   } as ViewStyle,
//
//   ButtonTitle: {
//     fontFamily: 'FiraSans-Light',
//     color: '#9E9E9E',
//     lineHeight: 22,
//     fontSize: 12,
//     marginVertical: 2,
//   } as TextStyle,
//
//   ButtonTitleChecked: {
//     color: '#041B67',
//   } as TextStyle,
//
//   IconContainer: {
//     width: 12 + 4,
//   } as ViewStyle,
//
//   Icon: {
//     marginLeft: 8,
//   } as ViewStyle,
//
//   // FlatList Styles
//
//   FlatListContainer: {
//     // justifyContent: 'center',
//     // alignItems:'center'
//     flex: 1,
//   } as ViewStyle,
//
//   // FlatListCard Styles
//
//   CardContainer: {
//     // flex: 1,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     // backgroundColor: 'red',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     height: 65,
//     // paddingVertical: 11,
//   } as ViewStyle,
//
//   TableContentIcon: {
//     alignSelf: 'center',
//     // marginTop: 5,
//     marginVertical: 7,
//     // backgroundColor: 'red',
//   } as ImageStyle,
//
//   TableDetailsContainer: {
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     // paddingVertical: 5,
//   } as ViewStyle,
//
//   TableDetails: {
//     fontSize: 16,
//     lineHeight: 19,
//     marginTop: 5,
//     marginBottom: 4,
//     // paddingHorizontal: 4,
//     fontFamily: 'FiraSans-Regular',
//     color: '#272933',
//   } as TextStyle,
//
//   RITText: {
//     backgroundColor: '#0175E3',
//     fontSize: 14,
//     color: '#FFFFFF',
//     fontFamily: 'FiraSans-Bold',
//     height: 21,
//     width: 48,
//     textAlign: 'center',
//     lineHeight: 21,
//     // paddingVertical: 3,
//     // marginBottom: 10,
//   } as TextStyle,
//
//   TableDetailsValues: {
//     // marginTop: 3,
//     fontSize: 10,
//     fontFamily: 'FiraSans-Regular',
//     color: '#9A9A9A',
//     // includeFontPadding: false
//   } as TextStyle,
//
//   Arrow: {
//     borderTopWidth: 0,
//     borderRightWidth: 1,
//     borderBottomWidth: 1,
//     borderLeftWidth: 0,
//     padding: 3,
//     transform: [{ rotate: '-45deg' }],
//   } as TextStyle,
// })
