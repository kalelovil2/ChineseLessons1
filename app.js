const numberDisplay = document.getElementById('numberDisplay');
const statusText = document.getElementById('status');
const heardText = document.getElementById('heardText');
const expectedText = document.getElementById('expectedText');
const gradeText = document.getElementById('gradeText');
const scoreText = document.getElementById('scoreText');
const newQuestionBtn = document.getElementById('newQuestionBtn');
const listenBtn = document.getElementById('listenBtn');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

let currentNumber = null;
let expectedCanonical = '';
let score = 0;
let total = 0;

function digitToChinese(d) {
  return ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'][d];
}

function sectionToChinese(num) {
  const units = ['', '十', '百', '千'];
  let str = '';
  const digits = String(num).split('').map(Number);

  for (let i = 0; i < digits.length; i++) {
    const d = digits[i];
    const pos = digits.length - i - 1;

    if (d === 0) {
      if (!str.endsWith('零') && i !== digits.length - 1 && digits.slice(i + 1).some(x => x !== 0)) {
        str += '零';
      }
    } else {
      if (!(d === 1 && pos === 1 && str === '')) {
        str += digitToChinese(d);
      }
      str += units[pos];
    }
  }

  return str || '零';
}

function numberToChinese(num) {
  if (num === 0) return '零';

  const bigUnits = ['', '万', '亿'];
  let unitIndex = 0;
  let result = '';
  let needsZero = false;

  while (num > 0) {
    const section = num % 10000;
    if (section !== 0) {
      let sectionStr = sectionToChinese(section) + bigUnits[unitIndex];
      if (needsZero && !sectionStr.startsWith('零')) {
        sectionStr = '零' + sectionStr;
      }
      result = sectionStr + result;
      needsZero = section < 1000;
    } else {
      needsZero = result.length > 0;
    }
    num = Math.floor(num / 10000);
    unitIndex++;
  }

  return result.replace(/零+/g, '零').replace(/零$/g, '');
}

function normalizeChinese(text) {
  return text
    .toLowerCase()
    .replace(/[\s,.;:!?，。！？]/g, '')
    .replace(/兩/g, '两')
    .replace(/俩/g, '两')
    .replace(/兩/g, '两')
    .replace(/两千/g, '二千')
    .replace(/两百/g, '二百')
    .replace(/两十/g, '二十')
    .replace(/两万/g, '二万')
    .replace(/两亿/g, '二亿')
    .replace(/ling/g, '零')
    .replace(/yi/g, '一')
    .replace(/er/g, '二')
    .replace(/san/g, '三')
    .replace(/si/g, '四')
    .replace(/wu/g, '五')
    .replace(/liu/g, '六')
    .replace(/qi/g, '七')
    .replace(/ba/g, '八')
    .replace(/jiu/g, '九')
    .replace(/shi/g, '十')
    .replace(/bai/g, '百')
    .replace(/qian/g, '千')
    .replace(/wan/g, '万')
    .replace(/yi/g, '亿')
    .replace(/零+/g, '零')
    .replace(/^一十/, '十')
    .replace(/零$/g, '');
}

function setNewQuestion() {
  currentNumber = Math.floor(Math.random() * 200000) + 1;
  expectedCanonical = normalizeChinese(numberToChinese(currentNumber));
  numberDisplay.textContent = currentNumber;
  expectedText.textContent = numberToChinese(currentNumber);
  heardText.textContent = '—';
  gradeText.textContent = '—';
  statusText.textContent = 'Ready. Press “Start Speaking”.';
}

function gradeAnswer(rawTranscript) {
  const normalized = normalizeChinese(rawTranscript);
  const isCorrect = normalized === expectedCanonical;

  total += 1;
  if (isCorrect) score += 1;

  heardText.textContent = rawTranscript;
  gradeText.textContent = isCorrect ? '✅ Correct' : '❌ Try again';
  scoreText.textContent = `${score} / ${total}`;
  statusText.textContent = isCorrect
    ? 'Great pronunciation and number form!'
    : 'Not quite. Check the expected expression and try another number.';
}

function setupRecognition() {
  if (!SpeechRecognition) {
    listenBtn.disabled = true;
    statusText.textContent = 'Speech recognition is not supported in this browser. Try Chrome/Edge.';
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'zh-CN';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    statusText.textContent = 'Listening... please speak now.';
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.trim();
    gradeAnswer(transcript);
  };

  recognition.onerror = (event) => {
    statusText.textContent = `Speech recognition error: ${event.error}`;
  };

  recognition.onend = () => {
    if (statusText.textContent.startsWith('Listening')) {
      statusText.textContent = 'No speech detected. Try again.';
    }
  };

  return recognition;
}

const recognition = setupRecognition();

newQuestionBtn.addEventListener('click', setNewQuestion);
listenBtn.addEventListener('click', () => {
  if (!currentNumber) {
    setNewQuestion();
  }
  recognition?.start();
});

setNewQuestion();
