/* =========================================================
   Writing Lab — home page search
   ---------------------------------------------------------
   As a student types, topic cards that don't match are hidden.
   Each card is searched by its title, its description, and its
   data-keywords attribute (extra words students might type).
   If JavaScript is off, every card simply stays visible.
   Nothing typed here is saved or sent anywhere.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  var input = document.getElementById('topic-search');
  if (!input) return; // only the home page has a search box

  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-topic]'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('.home-section'));
  var status = document.getElementById('search-status');

  // Make text easy to compare: lowercase, curly quotes -> straight, extra spaces removed
  function clean(text) {
    return text.toLowerCase()
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Save each card's searchable text once
  cards.forEach(function (card) {
    card.searchText = clean(card.textContent + ' ' + (card.getAttribute('data-keywords') || ''));
  });

  function runSearch() {
    var query = clean(input.value);
    var words = query.split(' ').filter(Boolean);
    var shown = 0;

    cards.forEach(function (card) {
      // A card matches when it contains EVERY word typed
      var match = words.every(function (w) { return card.searchText.indexOf(w) !== -1; });
      card.hidden = !match;
      if (match) shown++;
    });

    // Hide a whole section if none of its cards match
    sections.forEach(function (section) {
      var visible = section.querySelectorAll('[data-topic]:not([hidden])').length;
      section.hidden = visible === 0;
    });

    // Tell everyone (including screen readers) how many topics match
    if (!query) {
      status.textContent = '';
    } else if (shown === 0) {
      status.textContent = 'No matches for "' + input.value.trim() + '". Try a shorter word, like "quote" or "cite."';
    } else {
      status.textContent = shown + (shown === 1 ? ' topic matches.' : ' topics match.');
    }
  }

  input.addEventListener('input', runSearch);

  // Pressing Escape clears the search
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { input.value = ''; runSearch(); }
  });
});
