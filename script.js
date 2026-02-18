const currentWord = document.querySelector(".current-word");
const translateBtn = document.querySelector(".translate-btn");
const translatedWord = document.querySelector(".translated-word");
const box = document.querySelector(".box");
const getJson = async (word) => {
  try {
    const response = await fetch(
      `https://freedictionaryapi.com/api/v1/entries/en/${word}?translations=true`,
    );
    const data = await response.json();
    const translate = data.entries[0].senses.find(
      (e) => e.translations.length !== 0,
    );

    const rusLan = translate.translations.find((e) => e.language.code === "ru");
    console.log(data);
    translatedWord.innerHTML = rusLan.word;
    box.innerHTML = ""
    box.insertAdjacentHTML(
      "beforeend",
      `<li><span style="font-weight: bold;">Definition:</span> ${translate.definition}</li>`,
    );
    box.insertAdjacentHTML(
      "beforeend",
      `<li><span style="font-weight: bold;">Example:</span> ${translate.examples[0]}</li>`,
    );
    box.insertAdjacentHTML(
      "beforeend",
      `<li><span style="font-weight: bold;">Pronunciations:</span> ${data.entries[0].pronunciations[0].text}</li>`,
    );
    box.insertAdjacentHTML(
      "beforeend",
      `<li><span style="font-weight: bold;">Synonyms:</span> ${data.entries[0].synonyms.slice(0,5).join(', ')}</li>`,
    );
  } catch (error) {
    translatedWord.innerHTML = "We couldn't find it";
  }
};

translateBtn.addEventListener("click", (e) => {
  console.log(e);

  getJson(currentWord.value);
});
