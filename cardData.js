// ===== user data =====
const userData = {};
const users = [
  {name:"Alice", question:"What is your favorite fruit?", answer:"answer1", message:"Alice, your smile lights up the room!"},
  {name:"Bob", question:"Where were you born?", answer:"answer2", message:"Bob, you bring joy to everyone around you!"},
  // ... all 50 users
];

// Compute SHA-256 hashes
(async()=>{
  for(const user of users){
    const utf8 = new TextEncoder().encode(user.answer.toLowerCase().trim());
    const hashBuffer = await crypto.subtle.digest('SHA-256', utf8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const answerHash = hashArray.map(b => b.toString(16).padStart(2,'0')).join('');
    userData[user.name.toLowerCase()] = {
      question: user.question,
      answerHash: answerHash,
      message: user.message
    };
  }
})();

// UI functions
async function checkAnswer(){ /* ...same as before... */ }
function askQuestion(){ /* ...same as before... */ }
function launchConfetti(){ /* ...same as before... */ }
