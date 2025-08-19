function play(userChoice) {
    const choices = ['グー', 'チョキ', 'パー'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById('user-choice').textContent = `あなたの手：${userChoice}`;
    document.getElementById('computer-choice').textContent = `コンピュータの手：${computerChoice}`;

    if (userChoice === computerChoice) {
        document.getElementById('winner').textContent = '引き分け！';
    } else if (
        (userChoice === 'グー' && computerChoice === 'チョキ') ||
        (userChoice === 'チョキ' && computerChoice === 'パー') ||
        (userChoice === 'パー' && computerChoice === 'グー')
    ) {
        document.getElementById('winner').textContent = 'あなたの勝ち！';
    } else {
        document.getElementById('winner').textContent = 'コンピュータの勝ち！';
    }
}