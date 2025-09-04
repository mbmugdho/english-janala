const loadLessons = () => {
  fetch('https://openapi.programming-hero.com/api/levels/all')
    .then((response) => response.json())
    .then((json) => displayLessons(json.data))
}
loadLessons()
// lesson section
const displayLessons = (lessons) => {
  const levelContainer = document.getElementById('level-container')
  levelContainer.innerHTML = ''

  for (let lesson of lessons) {
    const btnDiv = document.createElement('div')
    btnDiv.innerHTML = `
              <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWords(${lesson.level_no})" class="btn btn-outline btn-primary lesson-button">
                <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no} </button>
    `
    levelContainer.appendChild(btnDiv)
  }
}

// displayword section
const loadLevelWords = (id) => {
  manageLoadingSpinner(true)
  const url = `https://openapi.programming-hero.com/api/level/${id}`
  fetch(url)
    .then((response) => response.json())
    .then((json) => {
      removeActive()
      const clickbtn = document.getElementById(`lesson-btn-${id}`)
      // console.log(clickbtn)
      clickbtn.classList.add('active')
      displayLevelWords(json.data)
    })
}

const removeActive = () => {
  const buttons = document.querySelectorAll('.lesson-button')
  buttons.forEach((button) => {
    button.classList.remove('active')
  })
}

const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`
  const response = await fetch(url)
  const details = await response.json()
  displayWordDetail(details.data)
}
const displayWordDetail = (word) => {
  console.log(word)
  const modalTitle = document.getElementById('wordDetail-container')
  modalTitle.innerHTML = `
  <div class="space-y-4" >
  <div><h2 class="text-2xl font-bold">${
    word.word
  } (<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h2>
          </div>
          <div><h2 class=" font-bold">Meaning</h2>
            <p>${word.meaning ? word.meaning : 'No Meaning Found'}</p>
          </div>
          <div><h2 class=" font-bold">Example</h2>
            <p>${word.example ? word.example : 'No Example Found'}</p>
          </div>
          <div><h2 class=" font-bold">সমার্থক শব্দ গুলো</h2>
            <div>${createElement(word.synonyms)}</div>
          </div>
          </div>
  
  `
  document.getElementById('word_modal').showModal()
}

const displayLevelWords = (words) => {
  console.log(words)
  const wordContainer = document.getElementById('word-container')
  wordContainer.innerHTML = ''

  if (words.length === 0) {
    wordContainer.innerHTML = `
    <div class="text-center col-span-full font-bangla space-y-3">
    <img class="mx-auto" src="./assets/alert-error.png" alt="" />
      <p class="font-normal text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h1 class="text-xl md:text-2xl lg:text-3xl font-semibold ">নেক্সট Lesson এ যান</h1>
    </div>
  `
    manageLoadingSpinner(false)
    return
  }

  words.forEach((word) => {
    console.log(word)
    const card = document.createElement('div')
    card.innerHTML = `
        <div
        class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4"
      >
        <h2 class="font-bold text-2xl">${
          word.word ? word.word : 'No Word Found'
        }</h2>
        <p class="font-semibold">Meaning /Pronunciation</p>
        <p class="text-2xl font-medium font-bnagla">"${
          word.meaning ? word.meaning : 'No Meaning Found'
        } / ${
      word.pronunciation ? word.pronunciation : 'No Pronunciation Found'
    }"</p>
        <div class="flex justify-between items-center mt-5">
          <button onclick="loadWordDetail(${
            word.id
          })" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-circle-info"></i>
          </button>
          <button 
          class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>

  `
    wordContainer.appendChild(card)
  })
  manageLoadingSpinner(false)
}

// for synonyms testing
const createElement = (arr) => {
  const htmlElements = arr
    .map((el) => `<span class="btn">${el}</span>`)
    .join(' ')
  return htmlElements
}

// manage loading spinner
const manageLoadingSpinner = (status) => {
  if (status === true) {
    document.getElementById('loading').classList.remove('hidden')
    document.getElementById('word-container').classList.add('hidden')
  } else {
    document.getElementById('word-container').classList.remove('hidden')
    document.getElementById('loading').classList.add('hidden')
  }
}
// to display in the ui i need to follow 4 rules
// 1. get the container where i want to display & empty it
// 2. get into every single lesson & create a div(loop case)
// 3. set the innerHTML of the div
// 4. append the child to the container
