//---------- API URLS ----------//
// List of All Dog Breeds
const allDogBreedsUrl = 
  "https://dog.ceo/api/breeds/list/all";
// (dynamic) Image of Dog by Breed
// https://dog.ceo/api/breed/${breed}/images


//---------- VARIABLES ----------//
let timer
let deleteFirstPicDelay


//---------- DOG BREED DROP DOWN LIST ----------//
//function to get list of dog breeds from the API
async function getAllDogBreeds() {
  const response = await fetch(allDogBreedsUrl);
  const allDogBreedsData = await response.json();
  createBreedList(allDogBreedsData.message)
}

// calling function to get dog breed list
getAllDogBreeds()

// function to create drop down list of dog breeds
function createBreedList(breedList) {
  document.getElementById("breed").innerHTML = `
    <select id= "select" onchange="picOfBreed(this.value)">
        <option>Pick a Dog</option>
        ${Object.keys(breedList).map(function (breed) {
          return `<option>${breed}</option>`
        }).join('')}
    </select>
  `
}


//---------- DOG PICTURES OF BREED CHOSEN ----------//
// function to show picture of the user's chosen dog breed
// whatever value selected in createBreedList function will pass through here
// we are going to fetch data from the dog api server, therefore we need to make the function asynch
async function picOfBreed(breed) {
  if (breed != "Pick a Dog") {
    const response = await fetch(`https://dog.ceo/api/breed/${breed}/images`);
    const data = await response.json()
    showPics(data.message)
  }
}

// function to have the images in the array show one by one
function showPics(images) {
  let currentPositionInArray = 0
  clearInterval(timer)
  clearTimeout(deleteFirstPicDelay)
  
  if (images.length > 1) {
    document.getElementById("dogshow").innerHTML = `
  <div class="dshow" style="background-image: url('${images[0]}')"></div>
  <div class="dshow" style="background-image: url('${images[1]}')"></div>
  `
  // code for when there are only 2 items in the array
  currentPositionInArray += 2
  if (images.length == 2) currentPositionInArray = 0
  timer = setInterval(nextDShow, 3000)
  } else {
    document.getElementById("dogshow").innerHTML = `
  <div class="dshow" style="background-image: url('${images[0]}')"></div>
  <div class="dshow"></div>
  `
  }

  // make the current position in array move to the next item in the array
  function nextDShow() {
    document.getElementById("dogshow").insertAdjacentHTML("beforeend", `<div class="dshow" style="background-image: url('${images[currentPositionInArray]}')"></div>`)
    deleteFirstPicDelay = setTimeout(function () {
      document.querySelector(".dshow").remove()
    }, 1000)
    if (currentPositionInArray + 1 >= images.length) {
      currentPositionInArray = 0
    } else {
      currentPositionInArray++
    }
  }
}