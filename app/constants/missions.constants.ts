import { GAME_TYPE } from './games.contants'
import { colors } from '@theme'

export const defaultCashGameTableConfig = {
  coinType: 1,
  bigBlind: 1,
  miniGamesTypeId: 1
}

export const defaultPracticeGameTableConfig = {
  configId: 0,
  gameType: GAME_TYPE.RING_GAME,
  buyInAmount: 6000
}

export const toolTipProps = {
  toolTipHeight: 100,
  toolTipWidth: 270
}

export const DefaultGradientColors = [colors.palette.brown412, colors.palette.brown422, colors.palette.blue161]
export const MissionsTableProgressBarColors = [colors.palette.yellowB03, colors.palette.yellowB03]
export const DefaultTextGradientColors = [colors.palette.yellow1AA, colors.palette.yellow77E, colors.palette.yellowF06]
export const MoneyTextGradientColors = [colors.palette.yellow221, colors.palette.yellow2552, colors.palette.yellow251]

export const RCBTips = [
  {
    id: 1,
    title: "missions.tip1HeaderText",
    subText: "missions.tip1SubText",
    icon: 'image_missions_table'
  },
  {
    id: 2,
    title: "missions.tip2HeaderText",
    subText: "missions.tip2SubText",
    icon: 'image_missions_money'
  },
  {
    id: 3,
    title: "missions.tip3HeaderText",
    subText: "missions.tip3SubText",
    icon: 'image_missions_casino'
  },
]

export const MissionsTimerShimmerPlaceholderColors = [colors.palette.blueD48, colors.palette.blueD48, colors.palette.blue25]
export const MissionsGameTableTimerShimmerColors = [colors.palette.blueC2B, colors.palette.blueC2B, colors.palette.gre7A7]
