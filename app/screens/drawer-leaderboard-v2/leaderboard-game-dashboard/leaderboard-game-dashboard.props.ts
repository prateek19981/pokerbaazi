import { GAME_TILES } from "@constants"

export interface LeaderboardGameDashboardProps {
  route: {
    params: {
      gameType: GAME_TILES.TEXAS | GAME_TILES.PLO
    }
  }
}
