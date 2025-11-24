const BASE_URL ="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");

for(let select of dropdowns) {
    for(currcode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currcode;
        newOption.value = currcode;
        if(select.name === "from" && currcode === "USD"){
            newOption.selected = "selected";
        } else if(select.name === "to" && currcode === "USD"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=> {
        updateFlag(evt.target);
    });
}

const updateFlag = (element)=> {
    let currcode = element.value;
    let countrycode = countryList[currcode];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
};

btn.addEventListener("click", async(evt)=> {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amval = amount.value;
    if(amval === "" || amval < 1 ) {
        amval = 1;
        amount.value = "1";
    }
    //console.log(amval);
    //console.log(fromcurr.value,tocurr.value);
    const URL=`${BASE_URL}/${fromcurr.value.toLowerCase()}/${tocurr.value.toLowerCase()}.json`
    
    
    
     let response = await fetch(URL);
     console.log(response); 
    //let data = await response.json();
    //console.log(data);


    
});