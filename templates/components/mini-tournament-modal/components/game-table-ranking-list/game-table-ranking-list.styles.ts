import { StyleSheet } from 'react-native'
import { Color } from '../../../../../app/utils/colors'


const color = {
  white: Color.WHITE,
  blue: Color.BLUE_95,
  hrBlack: Color.BLACK_15,
  container: Color.WHITE_02,
}

const font: { [key: string]: string } = {
  regular: 'FiraSans-Regular',
  medium: 'FiraSans-Medium',
  light: 'FiraSans-Light',
}

export const styles = StyleSheet.create({
  ListHeader: {
    height: 30,
    backgroundColor: '#163646',
    flexDirection: 'row'
  },
  RankHeader:{
   flex:0.20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  NameHeader: {
    flex:0.55,
    paddingLeft: 10,
    justifyContent: 'center'
  },
  ChipHeader: {
    flex:0.25,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 10
  },
  HeaderText: {
  fontSize: 11,
    fontFamily: font.regular,
    lineHeight: 13,
    color: '#FFFFFF'
  },
  RankBountyHeader: {
    flex:0.20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  NameBountyHeader: {
    flex:0.4,
    paddingLeft: 10,
    justifyContent: 'center',
  },
  ChipBountyHeader: {
    flex:0.25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  BountyHeader: {
    flex:0.15,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 10,
  },
  ListContainer: {
    height: '100%',
    backgroundColor: '#15282F'
  },
  ListText: {
    fontSize: 12,
    fontFamily: font.regular,
    lineHeight: 14,
    color: '#FFFFFF'
  },
  SubContainer: {
    flexDirection: 'row',
    height: 40,
    borderBottomWidth: 0.5,
    borderBottomColor: '#283B45'
  }
})
