"use strict";

//time of a page load
let loadTime = Date.now()
let headings, to_hide = [], unhide = [], aiAnswers = [], paaList = [], shortVideoList = [], images = [], thinking = [];

//create button
let button_div = document.createElement("div")
button_div.id = "hide_button"
button_div.role = "listitem"
let button_label = document.createElement("label")
button_label.innerText = "Hide "
let button_input = document.createElement("input")
button_input.type = "checkbox"
button_input.checked = true
button_label.classList.add("checked")
button_label.appendChild(button_input)
button_div.appendChild(button_label)
if (navigator.userAgent.search(/iphone|android/i) !== -1) button_label.classList.add("android");


//init storage
let types = ["paaList", "shortVideoList", "aiAnswers", "images", "thinking", "pasf", "pasfBottom"]
chrome.storage.local.get().then((data) => {
    for (let t of types) {
        if (data[t] === undefined) {
            chrome.storage.local.set({[t]: {hide: true}})
        }
    }
})


//add button changes listener
button_input.addEventListener("change", () => {
    hide_elements()
    if (button_input.checked) {
        button_label.classList.add("checked")
    } else {
        button_label.classList.remove("checked")
    }
})


let iId = setInterval(() => {
    if (chrome.runtime.getFrameId(window) === 0) {
        //insert button
        let insert_in = document.querySelector("#main div[role='list']")
        if (!document.querySelector("#hide_button")) {
            insert_in?.prepend(button_div)
        } else {
            document?.querySelector("#hide_button").replaceWith(button_div)
        }
        hide_elements();
        if (Date.now() - loadTime >= 20000) clearInterval(iId);
    };
}, 200)

function hide_elements() {
    chrome.storage.local.get().then((data) => {
        //find elements and change visibility
        document.querySelectorAll("span[role='heading'], div[role='heading'] > strong, div[role='heading'] > div > div > span").forEach((elm) => {
            switch (elm.innerText) {
                case "AI Overview":
                    if (!elm.closest("#rso div.ULSxyf")?.innerHTML.includes("<span>People also ask</span>")
                        && !elm.closest("#rso > div")?.innerHTML.includes("<span>People also ask</span>")) {
                        changeVisibility(elm, data["aiAnswers"]);
                        changeVisibility(elm, data["aiAnswers"], "#rcnt > div[role='main'] > style + div[jsname]")
                    }
                    break;
                case "Images":
                    changeVisibility(elm, data["images"])
                    break;
                case "Short videos":
                    changeVisibility(elm, data["shortVideoList"])
                    break;
                case "People also ask":
                    changeVisibility(elm, data["paaList"]);
                    break;
                case "People also search for":
                    debugger;
                    changeVisibility(elm, data["pasf"]);
                    changeVisibility(elm, data["pasfBottom"], "#botstuff #bres", true);
                    break;
                case "Thinking":
                    changeVisibility(elm, data["thinking"])
                    changeVisibility(elm, data["thinking"], "#rcnt > div[role='main'] > style + div[jsname]")
                    break;
            }
        })
    })
}


function changeVisibility(elm, obj, selector = "#rso div.ULSxyf", specific = false) {
    let el = elm.closest(selector)
    let elMob = specific ? undefined : elm.closest("#rso > div") // mobile version
    if (obj.hide && button_input.checked) {
        el?.classList.add("hidden")
        elMob?.classList.add("hidden")
    } else {
        el?.classList.remove("hidden");
        elMob?.classList.remove("hidden");
    }
}


chrome.storage.local.onChanged.addListener(hide_elements)