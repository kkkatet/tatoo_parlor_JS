//загрузка информации из XML файла
fetch('../XML_Data/UserComment.xml')
  .then(response => response.text()) // здесь мы получаем XML как строку
  .then(xmlS => {
    const parser = new DOMParser()
    const xmlDoc = parser.parseFromString(xmlS, 'application/xml')
    const infos = xmlDoc.getElementsByTagName('Informations')
    let name = []
    let info = []
    for (let i = 0; i < infos.length; i++) {
      name[i] = infos[i].getElementsByTagName('name')[0].textContent
      info[i] = infos[i].getElementsByTagName('info')[0].textContent
      // console.log(`Item ${i + 1}: Name = ${name}, info = ${value}`);
    }
    const NameBlock = document.querySelectorAll('.percentage-value')
    const InfoBlock = document.querySelectorAll('.percentage-description')
    NameBlock.forEach((elem, index) => {
      elem.textContent = `${name[index]}`
    })
    InfoBlock.forEach((elem, index) => {
      elem.textContent = `${info[index]}`
    })
  })
