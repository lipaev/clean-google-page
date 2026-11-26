"use strict";

let paaList = document.querySelector("#paaList")
let pasf = document.querySelector("#pasf")
let pasfBottom = document.querySelector("#pasfBottom")
let shortVideoList = document.querySelector("#shortVideoList")
let aiAnswers = document.querySelector("#aiAnswers")
let images = document.querySelector("#images")
let thinking = document.querySelector("#thinking")

chrome.tabs.query({active: true, currentWindow: true}).then(arr => {

    //set values for popup check boxes
    chrome.storage.local.get().then((items) => {
        paaList.checked = items.paaList.hide
        pasf.checked = items.pasf.hide
        pasfBottom.checked = items.pasfBottom.hide
        shortVideoList.checked = items.shortVideoList.hide
        aiAnswers.checked = items.aiAnswers.hide
        images.checked = items.images.hide
        thinking.checked = items.thinking.hide
    })

    //add listeners to checkboxes
    paaList.addEventListener("change", () => {
        chrome.storage.local.set({"paaList": {hide: paaList.checked}})
    })
    pasf.addEventListener("change", () => {
        chrome.storage.local.set({"pasf": {hide: pasf.checked}})
    })
    pasfBottom.addEventListener("change", () => {
        chrome.storage.local.set({"pasfBottom": {hide: pasfBottom.checked}})
    })
    shortVideoList.addEventListener("change", () => {
        chrome.storage.local.set({"shortVideoList": {hide: shortVideoList.checked}})
    })
    aiAnswers.addEventListener("change", () => {
        chrome.storage.local.set({"aiAnswers": {hide: aiAnswers.checked}})
    })
    images.addEventListener("change", () => {
        chrome.storage.local.set({"images": {hide: images.checked}})
    })
    thinking.addEventListener("change", () => {
        chrome.storage.local.set({"thinking": {hide: thinking.checked}})
    })
})