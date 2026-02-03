const BASE_URL = "https://lldev.thespacedevs.com/2.2.0"

// api functions here.
const getAstronautList=async()=>{
    const res = await fetch(`${BASE_URL}/astronaut`);//?format=json
    const json = await res.json()
    //console.log(json) //success
    return json;
}
export{getAstronautList}