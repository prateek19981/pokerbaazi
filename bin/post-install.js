#!/usr/bin/env node

const childProcess = require('child_process')
const os = require('os')

  /**
   * Do all things that need to be done after installing packages
   *
   * Yes, it slows down package installation a little, but it's nice to not
   * have to remember these extra steps.
   */
;[
  // Make sure we're set up correctly
  {command: 'solidarity'},

  // Apply patches
  {command: 'patch-package'},

  // Kill the metro bundler if it's running.
  // {
  //   command: 'pkill -f "cli.js start" || set exit 0',
  //   onlyPlatforms: ['darwin', 'linux'],
  // },

  // Make sure our native modules are androidX-happy
  // {command: 'jetify'},

  // Install pods
  // {command: 'pod repo update'},
  // {command: 'pod-install'},

  // on iOS, make sure our native modules are installed
  // {
  //   command: 'RUBYOPT="-W0" pod install',
  //   cwd: 'ios',
  //   onlyPlatforms: ['darwin'],
  // },
]
  .filter(({onlyPlatforms}) => !onlyPlatforms || onlyPlatforms.includes(os.platform()))
  .forEach(commandAndOptions => {
    const {command, onlyPlatform: _, ...options} = commandAndOptions
    try {
      childProcess.execSync(command, {
        stdio: 'inherit',
        ...options,
      })
    } catch (error) {
      process.exit(error.status)
    }
  })
