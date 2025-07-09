import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'
// === 1. Registered Users Map ===
const registeredUser = {
  Game: [
    'avneet.rana@moonshinetechnology.com',
    'bhupendra.joshi@moonshinetechnology.com',
    'shamshad.khan@moonshinetechnology.com',
    'kiranpreet.kaur@moonshinetechnology.com',
    'harsh.shukla@moonshinetechnology.com',
    'hritik.singh@moonshinetechnology.com',
    'manish.kumar@moonshinetechnology.com',
    'ankit.vat@moonshinetechnology.com',
    'chirayu.jhakal@moonshinetechnology.com',
    'ravi.singh@moonshinetechnology.com',
    'sunil.yadav@moonshinetechnology.com'
  ],
  Platform: [
    'ayush.palak@moonshinetechnology.com',
    'rishabh.sharma@moonshinetechnology.com',
    'pankaj.verma@moonshinetechnology.com',
    'rahul.syal@moonshinetechnology.com',
    'sarthak.srivastava@moonshinetechnology.com',
    'saurabh.prakash@moonshinetechnology.com'
  ],
  Growth: [
    'kartik.tandon@moonshinetechnology.com',
    'deepanshu.garg@moonshinetechnology.com',
    'harshit.tripathi@moonshinetechnology.com',
    'abhishek.yadav@moonshinetechnology.com',
    'darsh.parikh@moonshinetechnology.com',
    'nitin.tayal@moonshinetechnology.com',
    'sandeep.yadav@moonshinetechnology.com',
    'abhishek.bisht@moonshinetechnology.com'
  ],
  Payment: [
    'anandkumar@moonshinetechnology.com',
    'manish.dalal@moonshinetechnology.com',
    'sachin.garg@moonshinetechnology.com',
    'abhishek.tiwari@moonshinetechnology.com'
  ],
  PokerShots: [
    'karan.negi@moonshinetechnology.com',
    'nabhdeep.singh@moonshinetechnology.com',
    'shriyam.tyagi@moonshinetechnology.com',
    'himanshu.kunchal@moonshinetechnology.com',
    'prateek.gupta@moonshinetechnology.com'
  ]
}
// === 2. Create email → team map ===
const emailToTeam = {}
for (const team in registeredUser) {
  registeredUser[team].forEach(email => {
    emailToTeam[email] = team
  })
}
// === 3. Get all BUILD commits ===
const buildCommits = execSync('git log --grep="^BUILD:" --pretty=format:"%H|%s"')
  .toString()
  .trim()
  .split('\n')
if (buildCommits.length < 2) {
  console.error('❌ Not enough BUILD commits found.')
  process.exit(1)
}
// Get latest and previous BUILD commit info
const [latestBuildHash, latestBuildMsg] = buildCommits[0].split('|')
const [lastBuildHash] = buildCommits[1].split('|')
// === 4. Extract version and release type from latest BUILD commit ===
const versionMatch = latestBuildMsg.match(/BUILD:\s*(\d+\.\d+\.\d+)\+release\.(hard|soft)/)
if (!versionMatch) {
  console.error('❌ Failed to parse version info from BUILD commit.')
  process.exit(1)
}
const version = versionMatch[1]
const releaseType = versionMatch[2]
const apkUrl = `https://mobile.pokerbaazi.com/sources/release/PokerBaazi-release-${version}.apk`
// === 5. Get all commits between last and latest BUILD commits ===
const logFormat = '%ae|%an|%s'
const rawCommits = execSync(
  `git log ${lastBuildHash}..${latestBuildHash} --pretty=format:"%H|${logFormat}" --no-merges`
)
  .toString()
  .trim()
  .split('\n')
  .filter(Boolean)
  // Omit the last (most recent) commit (which is the BUILD commit)
  .slice(1)
// === 6. Group commits by team ===
const grouped = {}
console.log('rawCommits : ', rawCommits)
rawCommits.forEach(line => {
  const parts = line.split('|')
  if (parts.length < 4) {
    console.warn('⚠️ Skipping malformed commit:', line)
    return
  }
  const [, email, name, msg] = parts
  const team = emailToTeam[email] || 'Others'
  if (!grouped[team]) grouped[team] = []
  grouped[team].push(`* ${name}: ${msg}`)
})
// === 7. Format output ===
let output = ''
output += 'Release Candidate (RC) build deployed\n'
output += `• Version - ${version} ${releaseType}\n`
output += `• URL - ${apkUrl}\n\n`
console.log('grouped : ', grouped)
Object.keys(grouped).forEach(team => {
  output += `• ${team}\n`
  grouped[team].forEach(line => {
    output += `    ‣ ${line.slice(2)}\n` // replaces "* " with "‣ "
  })
  output += '\n'
})
// === 8. Write to file ===
const filePath = path.join(process.cwd(), `release-note-${version}.txt`)
fs.writeFileSync(filePath, output)
console.log(`✅ Release note saved to ${filePath}`)