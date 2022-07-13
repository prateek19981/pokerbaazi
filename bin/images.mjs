import { exec }  from 'child_process'
import fs from 'fs'
import chalk from 'chalk'
import inquirer from 'inquirer'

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

function welcomeUser() {
  console.log(chalk.green('CONVERT IMAGES TO SPECIFIC FORMAT'))
  console.log('')
}

async function explainUser() {
  console.log('This utility will: ')
  console.log('')
  console.log('  1) Collect information about images to convert')
  console.log('  2) Convert image to specific format')
  console.log('')
}

const files = []
async function enquireAppType() {
  while (files.length) { files.pop() }

  config = await inquirer.prompt([{
    type: 'input',
    name: 'imagePath',
    message: 'What is the path of the image parent directory',
    validate: async (value) => {
      value = value.trim()
      if(fs.existsSync(value)){
        console.log('')
        console.log('')
        console.log(chalk.red.bold('Following files will be converted'))
        fs.readdirSync(value)
          .filter(file => file.match('.*[(.png$)|(.jpg$)|(.webp$)]'))
          .forEach((file,index) => {
            console.log((index + 1) + '.\t' + file)
            files.push(file)
          })
        return true
      }
    }
  }, {
    type: 'list',
    name: 'outputExtension',
    message: 'What is the output format required?',
    choices: [
      { value: 'webp', name: 'WEBP' },
      { value: 'jpg', name: 'JPG' },
      { value: 'png', name: 'PNG' },
    ]
  }, {
    type: 'confirm',
    name: 'confirm',
    default: () => false,
    message: chalk.red.bold('ATTENTION!') + ' Everything is ready to start conversion! Confirm?'
  }
])

  console.log('')
}

async function saveChanges() {
  console.log('SAVING CHANGES')
  if (config.confirm) {
    const progressFeedback = setInterval(() => process.stdout.write(' . '), 1000)

    process.stdout.write(chalk.bold('Converting all the images'))
    files.forEach(file=>{
      console.log('')
      const inputFileName = `${config.imagePath}/${file}`
      const outputFileName = `${config.imagePath}/${file.replace(/.png|.jpg|.webp/,'')}.${config.outputExtension}`
      execCommand(`npx sharp -i ${inputFileName} -o ${outputFileName}`)
    })

    process.stdout.write(chalk.bold('🎉🎉Image conversion complete.🎉🎉'))
    console.log('')
    console.log('')

    clearInterval(progressFeedback)
  }

  return true
}

welcomeUser()
await explainUser()
await enquireAppType()
await saveChanges()
process.exit(0)
