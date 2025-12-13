const form = document.getElementById('contactForm');
const nameEl = document.getElementById('name');
const phoneEl = document.getElementById('phone');
const emailEl = document.getElementById('email');
const subjectEl = document.getElementById('subject');
const messageEl = document.getElementById('message');
const agreeEl = document.getElementById('agree');

const errs = {
    name: document.getElementById('err-name'),
    phone: document.getElementById('err-phone'),
    email: document.getElementById('err-email'),
    subject: document.getElementById('err-subject'),
    message: document.getElementById('err-message'),
    agree: document.getElementById('err-agree')
};

function clearErrors(){ 
    Object.values(errs).forEach(e=>e.textContent='');
    document.getElementById('formResult').style.display='none';
    document.getElementById('formResult').textContent='';
}

function isNumericString(s){
    if(!s) return false;
    let hasDigit = false;
    for(let i=0;i<s.length;i++){
        const ch = s[i];
        if(ch>='0' && ch<='9') hasDigit = true;
        else if(ch==='+'||ch==='-'||ch===' '||ch==='('||ch===')') continue;
        else return false;
    }
    return hasDigit;
}

function simpleEmailCheck(value){
    if(!value) return false;
    let atCount = 0;
    let atIndex = -1;
    for(let i=0;i<value.length;i++){
        if(value[i]==='@'){
            atCount++;
            atIndex = i;
        }
    }
    if(atCount !== 1) return false;
    let dotAfter = -1;
    for(let j=atIndex+2;j<value.length;j++){
        if(value[j]==='.'){
            dotAfter = j;
            break;
        }
    }
    if(dotAfter === -1) return false;
    if(dotAfter >= value.length-1) return false;
    return true;
}

form.addEventListener('submit', function(e){
    e.preventDefault();
    clearErrors();
    let valid = true;

    if(!nameEl.value || nameEl.value.trim().length < 2){
        errs.name.textContent = 'Please enter your full name (at least 2 characters).';
        valid = false;
    }

    const phoneVal = phoneEl.value.trim();
    if(!isNumericString(phoneVal) || phoneVal.replace(/[^0-9]/g,'').length < 7){
        errs.phone.textContent = 'Enter a valid phone number with at least 7 digits.';
        valid = false;
    }

    if(!simpleEmailCheck(emailEl.value.trim())){
        errs.email.textContent = 'Enter a valid email address.';
        valid = false;
    }

    if(!subjectEl.value){
        errs.subject.textContent = 'Please select an inquiry type.';
        valid = false;
    }

    if(!messageEl.value || messageEl.value.trim().length < 10){
        errs.message.textContent = 'Please provide more details (at least 10 characters).';
        valid = false;
    }

    if(!agreeEl.checked){
        errs.agree.textContent = 'You must agree to our Terms of Service.';
        valid = false;
    }

    if(!valid){
        return;
    }

    const resultEl = document.getElementById('formResult');
    resultEl.style.display='block';
    resultEl.textContent = 'Sending message...';
    resultEl.className = '';

    setTimeout(()=>{
        resultEl.className = 'success';
        resultEl.textContent = 'Thank you! Your message has been received by JCI contact center. We will respond within 2 business days.';
        form.reset();
    },800);
});

