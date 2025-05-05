export const SoftUpdateStatus = {
  IDLE: 'Check for updates',
  CHECKING: 'Checking for update...',
  DOWNLOADING: 'Downloading...',
  DOWNLOAD_AVAILABLE: (version: string) => `Download and install (${version})`,
  NO_UPDATE: 'No update available, try again',
  ERROR: 'Error checking update'
}