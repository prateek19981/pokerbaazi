import { Dimensions, ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const opponentModalStyles = {
  Wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000090',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 400
  } as ViewStyle,

  ModalStyle: {
    margin: 0,
    // justifyContent: 'center',
    zIndex: 400
  } as ViewStyle,

  PopupContainer: {
    width: Dimensions.get('window').width,
    backgroundColor: '#182932',
    borderWidth: 2,
    borderColor: '#1E414E',
  } as ViewStyle,

  UserDetailContainer: {
    height: 85
  } as ViewStyle,

  StatisticHeader: {
    height: 38,
    backgroundColor: '#0F181C',
    flexDirection: 'row'
  } as ViewStyle,

  StatisticContainer: {
   height: 186,
  } as ViewStyle,

  NotesHeader: {
     height: 30,
    backgroundColor: '#163646',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  NotesContainer: {
    height: 191,
  } as ViewStyle,

  SubUserDetailContainer: {
    marginLeft: 28,
    marginRight: 12,
    marginTop: 12,
    flexDirection: 'row',
  } as ViewStyle,

  ImageContainer: {
   justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  DeviceDetailContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2
  } as ViewStyle,

  DeviceText: {
    color: '#FFFFFF',
    lineHeight: 17,
    fontSize: 10,
    fontFamily: 'FiraSans-Regular',
    marginRight: 5
  } as TextStyle,

  UserDetailView: {
   justifyContent: 'center',
    flex: 1,
    paddingLeft: 10,
  } as ViewStyle,

  UserGroupText: {
    color: '#EFBD60',
    lineHeight: 12,
    fontSize: 9,
    fontFamily: 'FiraSans-Regular',
    marginLeft: 8
  } as TextStyle,

  UserDetailText: {
    color: '#FFFFFF',
    paddingTop: 2,
    lineHeight: 17,
    fontSize: 13,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  StatsFirstHeader: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatsSecondHeader: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BlueBarView: {
   backgroundColor: '#1D7BE7',
    width: 65,
    height: 2,
    position: 'absolute',
    bottom: 0
  } as ViewStyle,

  SubStatContainer: {
    height: 122,
    borderColor: '#707070',
    borderBottomWidth: 0.5,
  } as ViewStyle,

  FirstRowStatView: {
    height: 61,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  } as ViewStyle,

  SecondRowStatView: {
    height: 61,
    borderColor: '#707070',
    borderTopWidth: 0.5,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  } as ViewStyle,

  SeparateStatView: {
   alignItems: 'center',
    width: 80
  } as ViewStyle,

  Separator: {
   backgroundColor: '#707070',
    height: 19,
    width: 0.5
  } as ViewStyle,

  PercentageText: {
    color: '#FFFFFF',
    lineHeight: 18,
    fontSize: 15,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  CategoryText: {
    color: '#9D9A9A',
    lineHeight: 13,
    fontSize: 11,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  TourneyProgressView: {
    flexDirection: 'row',
   justifyContent: 'space-around',
    alignItems: 'center',
    height: 64
  } as ViewStyle,

  SeparateProgressView: {
    alignItems: 'center',
    width: 100
  } as ViewStyle,

  ProgressText: {
    color: '#9D9A9A',
    lineHeight: 11,
    fontSize: 9,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  ProgressTextOrange: {
    color: '#EF9F42',
    lineHeight: 17,
    fontSize: 14,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  ProgressTextBlue: {
    color: '#438DE3',
    lineHeight: 17,
    fontSize: 14,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  ProgressTextGreen: {
    color: '#21B148',
    lineHeight: 17,
    fontSize: 14,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  ProgressBarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
    flexDirection: 'row'
  } as ViewStyle,

  OrangeProgressBarText: {
    color: '#EF9F42',
    lineHeight: 13,
    fontSize: 11,
    fontFamily: 'FiraSans-Regular',
    marginRight: 3
  } as TextStyle,

  BlueProgressBarText: {
    color: '#438DE3',
    lineHeight: 13,
    fontSize: 11,
    fontFamily: 'FiraSans-Regular',
    marginLeft: 3
  } as TextStyle,

  OrangePercentageText: {
    color: '#EF9F42',
    lineHeight: 17,
    fontSize: 14,
    fontFamily: 'FiraSans-Regular',
    marginLeft: 5
  } as TextStyle,

  BluePercentageText: {
    color: '#438DE3',
    lineHeight: 17,
    fontSize: 14,
    fontFamily: 'FiraSans-Regular',
    marginRight: 3
  } as TextStyle,

  PercentageContainer: {
    position: 'absolute',
    width: 257,
    height: 40,
    justifyContent: 'space-between',
    flexDirection: 'row'
     } as ViewStyle,

  NotesInput: {
    backgroundColor: 'rgb(43,58,66)',
    borderRadius: 4,
    marginTop: 5,
    marginHorizontal: 7,
    height: 102
  } as ViewStyle,

  NotesPlaceholder: {
    color: '#828683',
    lineHeight: 17,
    fontSize: 14,
    fontFamily: 'FiraSans-Regular',
    marginLeft: 10,
    marginTop: 10
  } as TextStyle,

  ColorContainer: {
    margin: 15,
    height: 32,
    justifyContent: 'space-between',
    flexDirection: 'row'
  } as ViewStyle,

  ColorTag: {
    height: 32,
    width: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  StaticText: {
    color: '#9D9A9A',
    lineHeight: 14,
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
    marginLeft: 16
  } as TextStyle,

  NotesInputWrapper: {
    alignItems: 'center',
    flex: 1,
    backgroundColor: '#00000090',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 400
  } as ViewStyle,

  NotesInputContainer: {
    height: 279,
    width: Dimensions.get('window').width,
    backgroundColor: '#182932',
    borderWidth: 2,
    borderColor: '#1E414E',
    marginTop: '16%'
  } as ViewStyle,

  NotesTextInput: {
    backgroundColor: 'rgb(43,58,66)',
    borderRadius: 4,
    marginTop: 5,
    marginHorizontal: 7,
    height: 145,
  } as ViewStyle,

  Input: {
    padding: 0,
    margin: 10,
    fontSize: 14,
   lineHeight: 17,
   fontFamily: 'FiraSans-Regular'
  } as TextStyle,

  StaticNoteText: {
    color: '#9D9A9A',
    lineHeight: 14,
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
    textAlign: 'center',
    marginTop: 12
  } as TextStyle,

  ButtonContainer: {
    flexDirection: 'row',
    marginTop: 20,
    alignSelf: 'center'
  } as ViewStyle,

  CancelButton: {
    height: 35,
    width: 115,
    backgroundColor: '#C27215',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SaveButton: {
    height: 35,
    width: 115,
    backgroundColor: '#027D4E',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonText: {
    color: '#FFFFFF',
    lineHeight: 17,
    fontSize: 14,
    fontFamily: 'FiraSans-Medium',
  } as TextStyle,

  LottieContainer: {
   backgroundColor : '#0F181C',
    width: Dimensions.get('window').width,
    height: 219
  } as ViewStyle,

  BlackImageContainer : {
    backgroundColor: 'black',
    height: 52,
    width: 52,
    borderRadius: 26,
   position: 'absolute',
    zIndex: 2
} as ViewStyle,
}
