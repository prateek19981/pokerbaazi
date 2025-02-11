export const pubSubEventsConfig = {
  eventServiceMapping: {
    'current_leaderboard_rank_v2': 'centrifuge',
    'join_table': 'centrifuge',
    'all_active_lb_data': 'centrifuge',
    'current_leaderboard_stats_v2': 'centrifuge',
    'my_mission_earned_coins': 'centrifuge',
    'user_mission_progress': 'pusher',
    'user-mission-assigned-task': 'pusher',
    'all-user-mission-info': 'pusher',
    'join_table_ofc': 'centrifuge',
    'current_ofc_stats': 'centrifuge',
    'common': 'centrifuge'
  },
  publicEventServiceMapping: {
    'leaderboard_winners': 'centrifuge',
    'leaderboard_top_players': 'centrifuge'
  },
  isPusherEnabled: true,
  isCentrifugeEnabled: true
}
