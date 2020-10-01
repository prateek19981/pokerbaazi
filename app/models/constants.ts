export const cashGameVariants = {
  '1': 'Hold\'em',
  '2': 'PLO',
  '17': '5 PLO',
  '18': 'Texas 6+',
}

export enum lobbyType {
  cashGame = 1,
  tourney = 2,
  ofc = 10,
  freeTourney = 9,
}

export enum tourneyType {
  // all,
  // satellite,
  // special1,
  // special2,
  all = 1,
  satellite = 2,
  special1 = 3,
  special2 = 4,
}

export enum tourneyStatus {
  upcoming = 0,
  registering,
  seating,
  started,
  finished = 5,
  cancelled,
  lateRegistration = 8,
}
