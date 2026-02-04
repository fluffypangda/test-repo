let t=async()=>{let t=await fetch("https://lldev.thespacedevs.com/2.2.0/astronaut");return await t.json()};console.log(t());let a=document.querySelector(".astronaut-list");t().then(t=>{t.results.forEach(t=>{a.innerHTML+=`
    <li href="#" class="list-group-item list-group-item-action">
    <div class="d-flex w-100 justify-content-between">
        <img src="${t.profile_image_thumbnail}" class="rounded float-start" alt=""">    
        <h5 class="mb-1">${t.name} (${t.status.name})</h5>
        <small class="float-end">${t.date_of_birth}</small>
    </div>
    <small>${t.nationality} (${t.agency.name})</small>    
    <p class="mb-1">${t.bio} </p>
</li>
    `})});
//# sourceMappingURL=02 review-astronauts-example-初级fetch＋render的组合运用.8169e413.js.map
