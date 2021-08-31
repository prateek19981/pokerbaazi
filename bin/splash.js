const { exec } = require('child_process')
const fs = require('fs')
const path = require('path')
const chalk = require('chalk')
const inquirer = require('inquirer')

const sourceSplashScreen = path.resolve(__dirname, '../assets/splash-screen.png')
const appStarterAssetsPath = path.resolve(__dirname, '../app/screens/app-starter/assets')
const androidResDirectory = path.resolve(__dirname, '../android/app/src/main/res')

const iosImageDirectory = path.resolve(__dirname, '../ios/NewPokerBase/Images.xcassets')
const iosAppDelegateFile = path.resolve(__dirname, '../ios/NewPokerBase/AppDelegate.m')
const iosDirectory = path.resolve(__dirname, '../ios/NewPokerBase')
const iosPbxprojDirectory = path.resolve(__dirname, '../ios/NewPokerBase.xcodeproj/project.pbxproj')

process.env['VISUAL'] = 'nano'
process.env['EDITOR'] = 'nano'

let config = null

const execCommand = function(command) {
  return new Promise((resolve, reject) => {
    exec(command, (err, stdout, stderr) => {
      if (err) {
        console.error(`Error executing command: ${err.message}`)
        reject(err)
        return
      }
      if (stderr) {
        if (stderr === 'Everything up-to-date\n' || stderr.includes('new tag')) {
          resolve(stdout)
          return
        }
        console.error(`stderr: ${stderr}`)
        reject(stderr)
        return
      }
      // console.log(`stdout: ${stdout}`);
      resolve(stdout)
    })
  })
}

async function updateBundleSplash() {
  await execCommand(`npx sharp -i ${sourceSplashScreen} -o ${appStarterAssetsPath}/splash-screen.jpg -q 80 resize 510`)
  await execCommand(
    `npx sharp -i ${sourceSplashScreen} -o ${appStarterAssetsPath}/splash-screen@2x.jpg -q 80 resize 1020`,
  )
  await execCommand(
    `npx sharp -i ${sourceSplashScreen} -o ${appStarterAssetsPath}/splash-screen@3x.jpg -q 80 resize 1530`,
  )
}

async function updateAndroidSplash() {
  await execCommand(
    `npx sharp -i ${sourceSplashScreen} -o ${androidResDirectory}/mipmap-mdpi/bootsplash_logo.jpg -q 80 resize 510`,
  )
  await execCommand(
    `npx sharp -i ${sourceSplashScreen} -o ${androidResDirectory}/mipmap-hdpi/bootsplash_logo.jpg -q 80 resize 1020`,
  )
  await execCommand(
    `npx sharp -i ${sourceSplashScreen} -o ${androidResDirectory}/mipmap-xhdpi/bootsplash_logo.jpg -q 80 resize 1530`,
  )
}

async function pascalCaseToHyphenSeperated(str) {
  return str.replaceAll(/[A-Z]/g, g0 => '-' + g0.toLowerCase()).slice(1)
}

async function updateIOSSplash(previousIosSplashName, newIosSplashName) {
  const previousSplashImage = await pascalCaseToHyphenSeperated(previousIosSplashName)
  const newSplashImage = await pascalCaseToHyphenSeperated(newIosSplashName)

  await execCommand(`rm ${iosImageDirectory}/${previousIosSplashName}.imageset/${previousSplashImage}.jpg`)
  await execCommand(`rm ${iosImageDirectory}/${previousIosSplashName}.imageset/${previousSplashImage}@2x.jpg`)
  await execCommand(`rm ${iosImageDirectory}/${previousIosSplashName}.imageset/${previousSplashImage}@3x.jpg`)

  await execCommand(
    `sed -i '' -e 's/${previousSplashImage}/${newSplashImage}/g' ${iosImageDirectory}/${previousIosSplashName}.imageset/Contents.json`,
  )
  await execCommand(
    `sed -i '' -e 's/${previousIosSplashName}/${newIosSplashName}/g' ${iosDirectory}/${previousIosSplashName}.storyboard`,
  )
  await execCommand(`sed -i '' -e 's/${previousIosSplashName}/${newIosSplashName}/g' ${iosAppDelegateFile}`)
  await execCommand(`sed -i '' -e 's/${previousIosSplashName}/${newIosSplashName}/g' ${iosPbxprojDirectory}`)

  await execCommand(
    `mv ${iosImageDirectory}/${previousIosSplashName}.imageset ${iosImageDirectory}/${newIosSplashName}.imageset`,
  )
  await execCommand(
    `mv ${iosDirectory}/${previousIosSplashName}.storyboard ${iosDirectory}/${newIosSplashName}.storyboard`,
  )

  await execCommand(
    `npx sharp -i ${sourceSplashScreen} -o ${iosImageDirectory}/${newIosSplashName}.imageset/${newSplashImage}.jpg  -q 80 resize 510`,
  )
  await execCommand(
    `npx sharp -i ${sourceSplashScreen} -o ${iosImageDirectory}/${newIosSplashName}.imageset/${newSplashImage}@2x.jpg -q 80 resize 1020`,
  )
  await execCommand(
    `npx sharp -i ${sourceSplashScreen} -o ${iosImageDirectory}/${newIosSplashName}.imageset/${newSplashImage}@3x.jpg  -q 80 resize 1530`,
  )
}

async function getPreviousIosSplash() {
  const previousSplashPath = await execCommand(`find ${iosDirectory} -name *.storyboard`)
  const regex = new RegExp(iosDirectory + '|\\n|.storyboard|/', 'g')

  return previousSplashPath.replace(regex, '')
}

function welcomeUser() {
  console.log(chalk.green('UPDATE APP SPLASH SCREEN'))
  console.log('')
}

async function explainUser() {
  console.log('This utility will: ')
  console.log('')
  console.log('  1) Collect information about new splash screen')
  console.log('  2) Update splash screen for Android')
  console.log('  3) Update splash screen for IOS')
  console.log('  4) Update splash screen for JS')
  console.log('')
}

async function ensureFiles(files) {
  return Promise.all(
    Object.keys(files).map(
      fileName =>
        new Promise((resolve, reject) => {
          const fileContents = files[fileName]
          fs.access(fileName, fs.W_OK, err => {
            if (err) {
              if (err.code === 'ENOENT' && err.errno === -2) {
                if (fileContents) {
                  fs.writeFile(fileName, fileContents, err => {
                    if (err) {
                      console.error(`Could not create ${fileName} file!`)
                      reject(err)
                    } else {
                      // console.log(`Checking ${path.basename(fileName).underline} file write access -`, chalk.bold.green('CREATED'));
                      resolve(true)
                    }
                  })
                } else {
                  console.error(`Could not open ${fileName} file for write!`)
                  reject(err)
                }
              }
            } else {
              // console.log(`Checking ${path.basename(fileName).underline} file write access -`, 'OK'.bold.green);
              resolve(true)
            }
          })
        }),
    ),
  )
}

async function enquireUser() {
  const changesList = []
  const previousIosSplashName = await getPreviousIosSplash()
  config = await inquirer.prompt([
    {
      type: 'input',
      name: 'newIosSplashName',
      message: 'What will be the new IOS splash name?',
      default: () => previousIosSplashName,
      validate: value => {
        if (value === previousIosSplashName) {
          return 'Invalid splash name. Splash name should different from previous splash name'
        } else if (!/^[A-Z][a-z]*([A-Z][a-z])*/.test(value)) {
          return 'Invalid splash name. Splash name should be in pascal case (eg. SplashScreen)'
        }
        return true
      },
    },
    {
      type: 'confirm',
      name: 'confirm',
      default: () => {
        console.log('')
        changesList.forEach(line => console.log(chalk.green('  #'), line))
        console.log('')
        return false
      },
      message: chalk.red.bold('ATTENTION!') + ' Everything is ready to start updating splash! Confirm?',
    },
  ])
  config.previousIosSplashName = previousIosSplashName
  console.log('')
}

async function saveChanges() {
  console.log('SAVING CHANGES')
  if (config.confirm) {
    const progressFeedback = setInterval(() => process.stdout.write('.'), 1000)

    process.stdout.write(chalk.bold('  Working, please wait '))
    await updateBundleSplash()
    await updateAndroidSplash()
    await updateIOSSplash(config.previousIosSplashName, config.newIosSplashName)
    clearInterval(progressFeedback)
  }

  return true
}

welcomeUser()
ensureFiles({
  [sourceSplashScreen]: null,
  [appStarterAssetsPath]: null,
  [androidResDirectory]: null,
  [iosImageDirectory]: null,
  [iosAppDelegateFile]: null,
  [iosDirectory]: null,
  [iosPbxprojDirectory]: null,
})
  .then(async () => {
    await explainUser()
    await enquireUser()
    await saveChanges()
    process.exit(0)
  })
  .catch(() => {
    process.exit(0)
  })
