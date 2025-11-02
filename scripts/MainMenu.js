fetch('XML_Data/UserComment.xml')
  .then(response => response.text()) // здесь мы получаем XML как строку
  .then(xmlS => {
    const parser = new DOMParser()
    const xmlDoc = parser.parseFromString(xmlS, 'application/xml')
    const infos = xmlDoc.getElementsByTagName('User')
    let name = []
    let info = []
    for (let i = 0; i < infos.length; i++) {
      name[i] = infos[i].getElementsByTagName('Name')[0].textContent
      info[i] = infos[i].getElementsByTagName('Inform')[0].textContent
      // console.log(`Item ${i + 1}: Name = ${name}, info = ${value}`);
    }
    const NameBlock = document.querySelectorAll('#name')
    const InfoBlock = document.querySelectorAll('#Comment')
    NameBlock.forEach((elem, index) => {
      elem.textContent = `${name[index]}`
    })
    InfoBlock.forEach((elem, index) => {
      elem.textContent = `${info[index]}`
    })
  })

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger')
  const nav = document.querySelector('.nav')
  const navLinks = document.querySelectorAll('.nav a')

  if (burger) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('active')
      nav.classList.toggle('active')
    })

    // Закрытие при клике вне меню
    document.addEventListener('click', e => {
      if (!nav.contains(e.target) && !burger.contains(e.target)) {
        burger.classList.remove('active')
        nav.classList.remove('active')
      }
    })
  }
})
