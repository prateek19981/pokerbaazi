import { colors } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    margin: 16,
  },
  TitleContainer: {
    flex: 1,
    marginHorizontal: 35,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  Title: {
    fontWeight: '800',
    fontSize: 18,
    color: colors.palette.orangeE65,
    marginHorizontal: 12,
  },
  Line: {
    flex: 1,
    height: 2,
    backgroundColor: colors.palette.orangeE65,
    borderRadius: 8,
  },
  TabContainer: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.brownB5,
    backgroundColor: colors.palette.brownFFF,
    padding: 16,
  },
  TabTitleContainer: {
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.brown0F,
    marginRight: 8,
    justifyContent: 'center',
    overflow: 'hidden'
  },
  TabTitleContainerProgress: {
    position: 'absolute',
    height: '100%',
    backgroundColor: colors.palette.brown0F,
  },
  TabTitle: {
    fontWeight: '500',
    fontSize: 14,
    color: colors.palette.brown0F,
    marginHorizontal: 12,
  },
  Video: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.palette.black00,
    marginTop: 16,
    borderRadius: 8,
  },
  Footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 16,
    padding: 16,
    position: 'absolute',
    alignItems: 'flex-start',
    bottom: 0,
    borderRadius: 8,
  },
  Description: {
    fontWeight: '500',
    fontSize: 14,
    color: colors.palette.greyE9E,
    flex: 1,
  },
  FooterAction: {
    height: 36,
    width: 100,
    backgroundColor: colors.palette.redF27,
    borderRadius: 8,
    paddingHorizontal: 8,
    marginLeft: 50,
  },
  FooterActionTitle: {
    fontWeight: '500',
    fontSize: 14,
    color: colors.palette.white,
  },
  FlatlistContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
})

export const progressTextColors = [
  '#B56B0F',
  '#C97D20',
  '#D68B2D',
  '#E4A557',
  '#F2BC79',
  '#FDCF97',
  '#FFDBAD',
  '#FFDBAD',
  '#FFDBAD',
  '#FFDBAD',
  '#FFFFFF',
]
