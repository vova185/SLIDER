const entities = [
  {
    city: 'Rostov-on-Don. Admiral',
    area: '81 m2',
    rep_time: '3.5 month',
    rep_cost: 'upon request',
    img: 'img/rostov_admiral.png',
  },
  {
    city: 'Sochi thieves',
    area: '105 m2',
    rep_time: '4 month',
    rep_cost: 'upon request',
    img: 'img/sochi_thieves.png',
  },
  {
    city: 'Rostov-on-Don. Patriotic',
    area: '93 m2',
    rep_time: '3 month',
    rep_cost: 'upon request',
    img: 'img/rostov_patriot.png',
  }
]

const city = document.querySelector('.city');
const area = document.querySelector('.area');
const rep_time = document.querySelector('.rep_time');
const rep_cost = document.querySelector('.rep_cost');
const img = document.querySelector('.image');

const setEntity = (index) => {
  city.innerText = entities[index].city;
  area.innerText = entities[index].area;
  rep_time.innerText = entities[index].rep_time;
  rep_cost.innerText = entities[index].rep_cost;
  img.style.backgroundImage = `url(${entities[index].img})`;  
}

const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let currentIndex = 0;
setEntity(0);

prev.addEventListener('click', () => {
  if (currentIndex <= 0) {   
    setEntity(2);    
    currentIndex = 2; 
  } else {
  setEntity(currentIndex - 1);
  currentIndex -= 1;
  }
});

next.addEventListener('click', () => {      
  if (currentIndex >= 2) {   
    setEntity(0);    
    currentIndex = 0; 
  } else {
    setEntity(currentIndex + 1);
    currentIndex += 1;
  }
});
