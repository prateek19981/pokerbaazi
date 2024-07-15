import inquirer from 'inquirer'
import { exec } from 'child_process'
import fs from 'fs'
import path from 'path'
import chalk from 'chalk'

const __dirname = path.dirname('./') + '/pokerbaazi-mobile-app'
const sourceSplashScreen = path.resolve(__dirname, '../assets/splash-screen.png')
const sourceSchoolSplashScreen = path.resolve(__dirname, '../assets/splash-screen-school.png')
const sourceFreeSplashScreen = path.resolve(__dirname, '../assets/splash-screen-free.png')

const appStarterAssetsPath = path.resolve(__dirname, '../app/screens/app-starter/assets')
const androidResDirectory = path.resolve(__dirname, '../android/app/src/main/res')

const iosImageDirectory = path.resolve(__dirname, '../ios/PokerBaazi/Images.xcassets')
const iosAppDelegateFile = path.resolve(__dirname, '../ios/PokerBaazi/AppDelegate.mm')
const iosDirectory = path.resolve(__dirname, '../ios/PokerBaazi')
const iosPbxprojDirectory = path.resolve(__dirname, '../ios/PokerBaazi.xcodeproj/project.pbxproj')

process.env['VISUAL'] = 'nano'
process.env['EDITOR'] = 'nano'

let config = null
let selectedApp = null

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

function getNewSplashSource() {
  if (selectedApp.type === 'school') return sourceSchoolSplashScreen

  if (selectedApp.type === 'free') return sourceFreeSplashScreen

  return sourceSplashScreen
}

function getNewBundleSplashName() {
  if (selectedApp.type === 'school') return 'splash-screen-school'

  if (selectedApp.type === 'free') return 'splash-screen-free'

  return 'splash-screen'
}

function getNewAndroidSplashName() {
  if (selectedApp.type === 'school') return 'bootsplash_logo_school'

  if (selectedApp.type === 'free') return 'bootsplash_logo_free'

  return 'bootsplash_logo'
}

async function updateBundleSplash() {
  const newSplashSource = getNewSplashSource()
  const newSplashName = getNewBundleSplashName()

  await execCommand(`npx sharp -i ${newSplashSource} -o ${appStarterAssetsPath}/${newSplashName}.jpg resize 510`)
  await execCommand(`npx sharp -i ${newSplashSource} -o ${appStarterAssetsPath}/${newSplashName}@2x.jpg resize 1020`)
  await execCommand(`npx sharp -i ${newSplashSource} -o ${appStarterAssetsPath}/${newSplashName}@3x.jpg resize 1530`)
}

async function updateAndroidSplash() {
  const newSplashSource = getNewSplashSource()
  const newSplashName = getNewAndroidSplashName()

  await execCommand(`npx sharp -i ${newSplashSource} -o ${androidResDirectory}/mipmap-mdpi/${newSplashName}.jpg resize 510`)
  await execCommand(`npx sharp -i ${newSplashSource} -o ${androidResDirectory}/mipmap-hdpi/${newSplashName}.jpg resize 1020`)
  await execCommand(`npx sharp -i ${newSplashSource} -o ${androidResDirectory}/mipmap-xhdpi/${newSplashName}.jpg resize 1530`)
}

async function pascalCaseToHyphenSeperated(str) {
  return str.replace(/[A-Z]/g, g0 => '-' + g0.toLowerCase()).slice(1)
}

async function updateIOSSplash(previousIosSplashName, newIosSplashName) {
  const previousSplashImage = await pascalCaseToHyphenSeperated(previousIosSplashName)
  const newSplashImage = await pascalCaseToHyphenSeperated(newIosSplashName)
  const newSplashSource = getNewSplashSource()

  await execCommand(`rm ${iosImageDirectory}/${previousIosSplashName}.imageset/${previousSplashImage}.jpg`)
  await execCommand(`rm ${iosImageDirectory}/${previousIosSplashName}.imageset/${previousSplashImage}@2x.jpg`)
  await execCommand(`rm ${iosImageDirectory}/${previousIosSplashName}.imageset/${previousSplashImage}@3x.jpg`)

  await execCommand(`sed -i '' -e 's/${previousSplashImage}/${newSplashImage}/g' ${iosImageDirectory}/${previousIosSplashName}.imageset/Contents.json`)
  await execCommand(`sed -i '' -e 's/${previousIosSplashName}/${newIosSplashName}/g' ${iosDirectory}/${previousIosSplashName}.storyboard`)
  await execCommand(`sed -i '' -e 's/${previousIosSplashName}/${newIosSplashName}/g' ${iosAppDelegateFile}`)
  await execCommand(`sed -i '' -e 's/${previousIosSplashName}/${newIosSplashName}/g' ${iosPbxprojDirectory}`)

  await execCommand(`mv ${iosImageDirectory}/${previousIosSplashName}.imageset ${iosImageDirectory}/${newIosSplashName}.imageset`)
  await execCommand(`mv ${iosDirectory}/${previousIosSplashName}.storyboard ${iosDirectory}/${newIosSplashName}.storyboard`)

  await execCommand(`npx sharp -i ${newSplashSource} -o ${iosImageDirectory}/${newIosSplashName}.imageset/${newSplashImage}.jpg resize 510`)
  await execCommand(`npx sharp -i ${newSplashSource} -o ${iosImageDirectory}/${newIosSplashName}.imageset/${newSplashImage}@2x.jpg resize 1020`)
  await execCommand(`npx sharp -i ${newSplashSource} -o ${iosImageDirectory}/${newIosSplashName}.imageset/${newSplashImage}@3x.jpg resize 1530`)
}

async function getPreviousIosSplash() {

  const previousPokerSplashPath = await execCommand(`find ${iosDirectory} -name *.storyboard`)
  const previousSchoolSplashPath = await execCommand(`find ${iosDirectory} -name *School*.storyboard`)

  const regex = new RegExp(iosDirectory + '|\\n|.storyboard|/', 'g')

  const previousSchoolSplash = previousSchoolSplashPath.replace(regex, '')

  if (selectedApp.type === 'school') {
    return previousSchoolSplash
  } else {
    return previousPokerSplashPath.replace(regex, '').replace(previousSchoolSplash, '')
  }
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

async function enquireAppType() {
  selectedApp = await inquirer.prompt([{
    type: 'list',
    name: 'type',
    message: 'Which app splash needs to be updated?',
    choices: [
      { value: 'poker', name: 'PokerBaazi' },
      { value: 'school', name: 'PokerBaazi-School' },
      { value: 'free', name: 'PokerBaazi-Free' },
    ]
  }, {
    type: 'list',
    name: 'splashType',
    message: 'Which splash screen needs to be updated?',
    choices: [
      { value: 'all', name: 'All Splashes' },
      { value: 'js', name: 'JS Splash' },
      { value: 'native', name: 'Native Splash' },
    ]
  }])

  console.log('')
}

async function enquireSplashDetails() {
  const changesList = []
  const previousIosSplashName = await getPreviousIosSplash()

  const questions = []
  if (selectedApp.splashType !== 'js') {
    if (selectedApp.type !== 'free') {

      questions.push({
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
      })

    }
  }
  questions.push({
    type: 'confirm',
    name: 'confirm',
    default: () => {
      console.log('')
      changesList.forEach(line => console.log(chalk.green('  #'), line))
      console.log('')
      return false
    },
    message: chalk.red.bold('ATTENTION!') + ' Everything is ready to start updating splash! Confirm?',
  })

  config = await inquirer.prompt(questions)
  config.previousIosSplashName = previousIosSplashName

  console.log('')
}

async function saveChanges() {
  console.log('SAVING CHANGES')
  if (config.confirm) {
    const progressFeedback = setInterval(() => process.stdout.write(' . '), 1000)

    if (['all', 'js'].includes(selectedApp.splashType)) {
      process.stdout.write(chalk.bold(' Updating bundle splash '))
      await updateBundleSplash()
    }

    if (['all', 'native'].includes(selectedApp.splashType)) {

      process.stdout.write(chalk.bold(' Updating android splash '))
      await updateAndroidSplash()

      process.stdout.write(chalk.bold(' Updating ios splash '))
      await updateIOSSplash(config.previousIosSplashName, config.newIosSplashName)

    }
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
    await enquireAppType()
    await enquireSplashDetails()
    await saveChanges()
    process.exit(0)
  })
  .catch(() => {
    process.exit(0)
  })
