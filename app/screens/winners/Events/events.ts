
import { winnersConfig } from '../Config/winners-config'

const tournamentType = winnersConfig.WinnerScreen.tournamentType

export const TRACK_EVENTS = {
  WINNERS_BOTTOM_SHEET_CLICKED: `${tournamentType}_winners_bottom_sheet_clicked`,
  WINNER_CARD_CLICKED: `${tournamentType}_winner_card_clicked`, //done
  WINNER_CARD_SWIPED: `${tournamentType}_winner_swipe`, // done
  VIEW_ALL_EVENTS_CLICKED: `${tournamentType}_view_all_events_clicked`, // done
  ALL_EVENTS_TOURNAMENT_CLICKED: `${tournamentType}_all_events_tournament_clicked`,
  FINAL_TABLE_CLICKED: `${tournamentType}_ft_clicked`, //done
  SHARE_CLICKED: `${tournamentType}_share_clicked` //done
}