// Shows the slide pictures for the visitor's language. The words are in i18n/; the alt text is the slide's own words.
(function () {
  var I = window.DSI18n, DICT = window.DECK_I18N;
  var have = function (l) { return DICT[l] ? l : "en"; };
  var alt = function (d) {
    return [d.t, d.sub, d.who].concat((d.msgs || []).map(function (m) { return m[1]; }), (d.items || []).map(function (i) { return [].concat(i).join(": "); }), d.note, d.foot)
      .filter(Boolean).join(". ").replace(/\n/g, ", ");
  };
  function show(l) {
    var lang = have(l), L = DICT[lang], list = document.getElementById("deck");
    I.applyLang(lang); I.translate(L);
    document.title = L.meta.title;
    document.querySelector('meta[name="description"]').content = L.meta.description;
    document.getElementById("dl").href = L.ui.file;
    list.textContent = "";
    L.deck.forEach(function (d, i) {
      var n = String(i + 1).padStart(2, "0"), li = document.createElement("li"), a = document.createElement("a"), img = document.createElement("img");
      img.src = "slides/" + lang + "-" + n + ".png";
      img.width = 1600; img.height = 900; img.alt = L.ui.slide + " " + (i + 1) + ". " + alt(d);
      if (i > 1) img.loading = "lazy";
      a.href = img.src; a.appendChild(img); li.appendChild(a); list.appendChild(li);
    });
    return lang;
  }
  var lang = show(I.pickLang());
  I.langMenu(document.getElementById("lang"), { current: lang, label: DICT[lang].meta.lang_label, onChange: show });
})();
