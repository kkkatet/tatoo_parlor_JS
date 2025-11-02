//запись

function todayDateString() {
  var today = new Date()
  var dd = today.getDate()
  var mm = today.getMonth() + 1 //January is 0 so need to add 1 to make it 1!
  var yyyy = today.getFullYear()
  if (dd < 10) {
    dd = '0' + dd
  }
  if (mm < 10) {
    mm = '0' + mm
  }

  today = yyyy + '-' + mm + '-' + dd
  return today
}

document.addEventListener('DOMContentLoaded', function () {
  const appointmentForm = document.querySelector('#appointmentForm')

  if (appointmentForm) {
    const submitFormButton = appointmentForm.querySelector('#submitFormButton')

    if (submitFormButton) {
      submitFormButton.addEventListener('click', function () {
        const date = appointmentForm.querySelector('#date')
        const time = appointmentForm.querySelector('#time')
        const name = appointmentForm.querySelector('#name').value
        const phone = appointmentForm.querySelector('#phone').value
        const master = appointmentForm.querySelector('#master').value

        // form validation (regexp) regexp.matchAll
        const confirmationMessage = `${name}, мастер ${master} будет вас ожидать ${date.value} в ${time.value} и свяжется с вами в ближайшее время по ${phone}.`
        alert(confirmationMessage)
      })
    }
  }

  if (window.location.pathname.endsWith('confirmation.html')) {
    const confirmationMessage = localStorage.getItem('confirmationMessage')
    document.getElementById('confirmationMessage').textContent =
      confirmationMessage
  }
})

//консультация

function sendForm(masterName) {
  const consultForm = document.querySelector('#formConsultation')

  if (consultForm) {
    const submitFormButton = consultForm.querySelector('#submitFormButton')
    if (submitFormButton) {
      submitFormButton.addEventListener('click', function () {
        const date = consultForm.querySelector('#date')
        const time = consultForm.querySelector('#time')
        const name = consultForm.querySelector('#name').value

        // form validation (regexp) regexp.matchAll
        const confirmationMessage = `${name}, мастер ${masterName} будет вас ожидать ${date.value} в ${time.value}.`
        alert(confirmationMessage)
      })
    }
  }
}

let consult = document.getElementById('consult')
if (consult) {
  const Forms = document.getElementById('formConsultation')
  const FormsC = document.getElementById('formContainer')
  consult.addEventListener('click', () => {
    Forms.classList.toggle('active')
    FormsC.classList.toggle('active')
  })
  let DisActive = document.getElementById('DisableActive')
  DisActive.addEventListener('click', () => {
    Forms.classList.remove('active')
    FormsC.classList.remove('active')
  })
}
