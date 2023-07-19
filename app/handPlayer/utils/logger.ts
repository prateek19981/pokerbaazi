let logger = null

export const Logger = {

  info: (...messages: any[]) => {
    logger?.info?.(...messages)
  },

  log: (...messages: any[]) => {
    logger?.log?.(...messages)
  },

  error: (...messages: any[]) => {
    logger?.error?.(...messages)
  },

  setLogger: (l: any) => {
    logger = l
  },
}
