import './style.css'

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSeZnPVd9wym4A-CSUhHCcuD0OfGJ1WNgmycrBOBzI9qAGhwYw/formResponse';

// Entry points
const ENTRIES = {
  name: 'entry.698216867',
  grade: 'entry.1141944188',
  hobby: 'entry.1100952214',
  expectation: 'entry.130154198'
};

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="container">
    <div class="header">
      <h1>🎨 설문조사 참여하기 ✨</h1>
      <p class="subtitle">여러분의 소중한 의견을 들려주세요! 💝</p>
    </div>
    
    <form id="surveyForm" class="survey-form">
      <div class="form-group">
        <label for="name" class="form-label">
          <span class="emoji">👤</span> 이름은 무엇인가요?
        </label>
        <input 
          type="text" 
          id="name" 
          name="name" 
          class="form-input" 
          placeholder="이름을 입력해주세요 🖊️"
          required
        />
      </div>
      
      <div class="form-group">
        <label class="form-label">
          <span class="emoji">🎓</span> 학년을 선택해주세요
        </label>
        <div class="grade-buttons">
          <button type="button" class="grade-btn" data-grade="1">
            <span class="grade-number">1</span>
            <span class="grade-text">학년</span>
          </button>
          <button type="button" class="grade-btn" data-grade="2">
            <span class="grade-number">2</span>
            <span class="grade-text">학년</span>
          </button>
          <button type="button" class="grade-btn" data-grade="3">
            <span class="grade-number">3</span>
            <span class="grade-text">학년</span>
          </button>
        </div>
        <input type="hidden" id="grade" name="grade" required />
      </div>
      
      <div class="form-group">
        <label for="hobby" class="form-label">
          <span class="emoji">🎯</span> 취미
        </label>
        <input 
          type="text" 
          id="hobby" 
          name="hobby" 
          class="form-input" 
          placeholder="취미를 입력해주세요 🎮"
          required
        />
      </div>
      
      <div class="form-group">
        <label for="expectation" class="form-label">
          <span class="emoji">🌟</span> 이 수업에서 바라는 바
        </label>
        <textarea 
          id="expectation" 
          name="expectation" 
          class="form-textarea" 
          placeholder="이 수업에서 기대하는 바를 입력해주세요 💭"
          rows="4"
          required
        ></textarea>
      </div>
      
      <button type="submit" class="submit-btn" id="submitBtn">
        <span class="btn-text">제출하기 🚀</span>
        <span class="btn-loading" style="display: none;">전송 중... ⏳</span>
      </button>
    </form>
    
    <div id="message" class="message"></div>
  </div>
`;

const form = document.getElementById('surveyForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = submitBtn.querySelector('.btn-text');
const btnLoading = submitBtn.querySelector('.btn-loading');
const messageDiv = document.getElementById('message');

// Grade button functionality
let gradeButtons = [];
let gradeInput = null;

// Wait for DOM to be ready
setTimeout(() => {
  gradeButtons = document.querySelectorAll('.grade-btn');
  gradeInput = document.getElementById('grade');
  
  if (gradeButtons.length > 0 && gradeInput) {
    gradeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all buttons
        gradeButtons.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        // Set hidden input value
        if (gradeInput) {
          gradeInput.value = btn.dataset.grade;
        }
      });
    });
  }
}, 100);

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // Get form values
  const nameInput = document.getElementById('name');
  const gradeInputEl = document.getElementById('grade');
  const hobbyInput = document.getElementById('hobby');
  const expectationInput = document.getElementById('expectation');
  
  const name = nameInput ? nameInput.value.trim() : '';
  const grade = gradeInputEl ? gradeInputEl.value : '';
  const hobby = hobbyInput ? hobbyInput.value.trim() : '';
  const expectation = expectationInput ? expectationInput.value.trim() : '';
  
  if (!name || !grade || !hobby || !expectation) {
    showMessage('모든 항목을 입력해주세요! 😊', 'error');
    return;
  }
  
  // Prepare form data
  const formData = new URLSearchParams();
  formData.append(ENTRIES.name, name);
  formData.append(ENTRIES.grade, grade);
  formData.append(ENTRIES.hobby, hobby);
  formData.append(ENTRIES.expectation, expectation);
  
  // Show loading state
  submitBtn.disabled = true;
  btnText.style.display = 'none';
  btnLoading.style.display = 'inline';
  messageDiv.textContent = '';
  messageDiv.className = 'message';
  
  try {
    // Submit to Google Forms with no-cors mode
    const response = await fetch(GOOGLE_FORM_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString()
    });
    
    // Since we're using no-cors, we can't read the response
    // But the form should be submitted successfully
    showMessage('설문이 성공적으로 제출되었습니다! 감사합니다! 🎉✨', 'success');
    form.reset();
    // Reset grade buttons
    if (gradeButtons.length > 0) {
      gradeButtons.forEach(b => b.classList.remove('active'));
    }
    
    // Reset button state after a delay
    setTimeout(() => {
      submitBtn.disabled = false;
      btnText.style.display = 'inline';
      btnLoading.style.display = 'none';
    }, 2000);
    
  } catch (error) {
    console.error('Error submitting form:', error);
    showMessage('제출 중 오류가 발생했습니다. 다시 시도해주세요! 😅', 'error');
    
    // Reset button state
    submitBtn.disabled = false;
    btnText.style.display = 'inline';
    btnLoading.style.display = 'none';
  }
});

function showMessage(text, type) {
  messageDiv.textContent = text;
  messageDiv.className = `message ${type}`;
  messageDiv.style.display = 'block';
  
  if (type === 'success') {
    setTimeout(() => {
      messageDiv.style.display = 'none';
    }, 5000);
  }
}
