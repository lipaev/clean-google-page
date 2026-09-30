//create button
let button_div = document.createElement("div")
button_div.id = "hide_button"
button_div.role = "listitem"
let button_label = document.createElement("label")
button_label.innerText = "Hide "
let button_input = document.createElement("input")
button_input.type = "checkbox"
button_input.checked = true
button_label.appendChild(button_input)
button_div.appendChild(button_label)

//time of a page load
let loadTime = Date.now()

if (navigator.userAgent.search(/iphone|android/i) !== -1) {
    //For android or iphone
    let ai_answer_andr;

    let iId = setInterval(() => {
        ai_answer_andr = document.querySelectorAll("#rso > div:has(div[role='heading'][aria-level='2'], span[role='heading'][aria-level='2'])")

        if (ai_answer_andr && chrome.runtime.getFrameId(window) === 0) {
            chrome.runtime.sendMessage({});
            hide_elements();
            if (Date.now() - loadTime >= 3000) clearInterval(iId);
        };
    }, 30)

    function hide_elements() {
        //add classes by event
        button_input.addEventListener("change", () => {
            let headings = ["AI Overview", "People also ask", "People also search for"]
            if (button_input.checked) {
                for (let el of ai_answer_andr) {
                    if (headings.includes(
                        el.querySelector("div[role='heading'][aria-level='2']")?.textContent
                    ) || headings.includes(
                        el.querySelector("span[role='heading'][aria-level='2']")?.textContent
                    )) {
                        el?.classList.add("hidden")
                    }
                }
                button_label.classList.add("checked")
            } else {
                for (let el of ai_answer_andr) {
                    if (headings.includes(
                        el.querySelector("div[role='heading'][aria-level='2']")?.textContent
                    ) || headings.includes(
                        el.querySelector("span[role='heading'][aria-level='2']")?.textContent
                    )) {
                        el?.classList.remove("hidden")
                    }
                }
                button_label.classList.remove("checked")
            }
        })
        button_input.dispatchEvent(new Event('change', { bubbles: true }));

        let insert_in_andr = document.querySelector("#main div[role=list]:has(div[role='listitem'])")
        if (!document.querySelector("#hide_button")) {
            insert_in_andr?.prepend(button_div)
            button_label.classList.add("android")
        } else {
            document?.querySelector("#hide_button").replaceWith(button_div)
        }
    }

} else {
    //For other platforms
    let paa, paa2, ai_answer, middle_ai_answer, tarf, to_hide;

    let iId = setInterval(() => {

        ai_answer = document.querySelector("#rcnt > style + div > div[data-hveid]")
        middle_ai_answer = document.querySelector("#rso > div > div:has(#m-x-content svg[aria-hidden='true'] ~ div[role='heading'])[class]")
        //"People also ask"
        paa = document.querySelector("#rso > div > div:has(div[class][data-rpos] > div[jsname][data-initq] > div > div[jsname])")
        paa2 = document.querySelectorAll("#rso > div:has(div[role='heading'][aria-level='2'], span[role='heading'][aria-level='2'])")
        //empty "these are results for"
        tarf = document.querySelector("#rcnt > style + div[class] > div[class]:has(div[data-hb][data-vcap]):not(:has(dynamic-visibility-control))")
        to_hide = [ai_answer, middle_ai_answer, paa, tarf]

        if ((ai_answer || middle_ai_answer || paa) && chrome.runtime.getFrameId(window) === 0) {
            chrome.runtime.sendMessage({});
            hide_elements();
            clearInterval(iId)
        };

    }, 30)


    function hide_elements() {
        //add classes by event
        button_input.addEventListener("change", () => {
            if (button_input.checked) {
                for (let t of to_hide) {
                    t?.classList.add("hidden")
                }
                button_label.classList.add("checked")
            } else {
                for (let t of to_hide) {
                    t?.classList.remove("hidden")
                }
                button_label.classList.remove("checked")
            }
        })
        button_input.dispatchEvent(new Event('change', { bubbles: false }));

        //insert button
        let insert_in = document.querySelector("#main div[role='list']")
        if (!document.querySelector("#hide_button")) {
            insert_in?.prepend(button_div)
        } else {
            document?.querySelector("#hide_button").replaceWith(button_div)
        }
    }
}
