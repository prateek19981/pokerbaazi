import { colors } from '@theme'

export const defaultCashGameTableConfig = {
  coinType: 1,
  bigBlind: 1,
  miniGamesTypeId: 1
}

export const toolTipProps = {
  toolTipHeight: 100,
  toolTipWidth: 270
}

export const DefaultGradientColors = [colors.palette.brown412, colors.palette.brown422, colors.palette.blue161]
export const MissionsTableProgressBarColors = [colors.palette.yellowB03, colors.palette.yellowB03]
export const DefaultTextGradientColors = [colors.palette.yellow1AA, colors.palette.yellow77E, colors.palette.yellowF06]
export const MoneyTextGradientColors = [colors.palette.yellow221, colors.palette.yellow2552, colors.palette.yellow251]

export const MissionsTimerShimmerPlaceholderColors = [colors.palette.blueD48, colors.palette.blueD48, colors.palette.blue25]
export const MissionsGameTableTimerShimmerColors = [colors.palette.blueC2B, colors.palette.blueC2B, colors.palette.gre7A7]

export enum MISSIONS_TASK_TYPES {
  HAND = 'hand',
  FTD = 'ftd'
}

export enum MISSIONS_REWARD_TYPES {
  RCC = 'rcc',
  RCB = 'rcb',
}

export enum MISSIONS_TOOLTIP_POPOVER_TYPES {
  DEFAULT = 'default',
  COIN = 'coin'
}

export enum MISSIONS_REDIRECTION_FROM {
  MODAL= 'Daily Task UI',
  SCREEN= 'Daily Tasks'
}

export enum MISSIONS_TOOLTIP_VARIANTS {
  TnC = 'tnc',
  ICON = 'icon'
}
