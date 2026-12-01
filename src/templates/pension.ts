import type {Fields} from '../flow/machine';

const provided=(value:string|null)=>value||'[not provided]';

export function makeLetter(fields:Fields){
  return [
    `To: The Pension Disbursing Authority / Branch Manager\nDate: ${new Date().toLocaleDateString('en-IN')}`,
    'Subject: Request for restoration of stopped pension\n\nRespected Sir/Madam,',
    `I am writing on behalf of ${provided(fields.pensionerName)}, a pensioner whose pension has stopped since ${provided(fields.stoppedSinceMonth)}. I request you to kindly verify the pension account and restore the monthly pension at the earliest.`,
    `Pension payment details: PPO number ${provided(fields.ppoNumber)}; bank and branch ${provided(fields.bankAndBranch)}. Please contact me at ${provided(fields.phoneNumber)} if further information is required.`,
    `Thank you for your assistance.\n\nYours faithfully,\n${provided(fields.pensionerName)}\nPhone: ${provided(fields.phoneNumber)}`,
    'Enclosures: PPO copy, bank passbook copy, Aadhaar copy'
  ];
}
