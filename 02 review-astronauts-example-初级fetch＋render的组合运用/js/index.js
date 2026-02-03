// js here.
import { getAstronautList } from "./api/astronaut";
import { renderAstronautListItem } from "./dom/astronaut";

console.log(getAstronautList())

//let results = (await getAstronautList()).results;
let astronautList = document.querySelector('.astronaut-list')
getAstronautList().then((result)=>{
    result.results.forEach(result =>{
    renderAstronautListItem(result,astronautList)
    })
})
