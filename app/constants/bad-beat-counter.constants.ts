import { colors } from "@theme"

export const badBeatCounterToolTipProps = {
  toolTipHeight: 60,
  toolTipWidth: 200
}

export const BAD_BEAT_GRADIENT_COLORS = [colors.palette.blue0518, colors.palette.blueF1E, colors.palette.blueF1E]
export const TEXT_SIZE_THRESHOLD = 1000

export enum BAD_BEAT_CARD_TYPES {
  PLAYER_A_CARDS = 'playerACards',
  PLAYER_B_CARDS = 'playerBCards',
  COMMUNITY_CARDS = 'communityCards'
}
