import { SKILL_HEADER_HEIGHT, STATS_ITEM_MARGIN_TOP, STATS_USERNAME_HEIGHT, TOTAL_SKILL_CARD_HEIGHT } from '@components'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../../../poker-table-view/poker-table-view.config'
import { POPUP_WIDTH } from '../../../constants'

const CONTAINER_TOP = ((Device.screenHeight - TOTAL_SKILL_CARD_HEIGHT) / 2)
  + SKILL_HEADER_HEIGHT
  + STATS_ITEM_MARGIN_TOP
  + STATS_USERNAME_HEIGHT - 8

export const styles = StyleSheet.create({

  OuterContainer: {
    width: Device.screenWidth,
    height: Device.screenHeight,
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: Z_INDEX_MODALS.USER_INFO_NOTES_EDIT,
    justifyContent: 'center'
  } as ViewStyle,

  InnerContainer: {
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2
  } as ViewStyle,

  SkillCardTutorialContainer: {
    paddingTop: CONTAINER_TOP,
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2
  } as ViewStyle,

  SkillCardTutorialFooterContainer: {
    top: CONTAINER_TOP - 50
  } as ViewStyle

})
