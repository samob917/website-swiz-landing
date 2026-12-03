// The home page's entrance (headline rising, "Again." typing, the owl flying
// in) plays once per visit. Coming back to the home page from another page
// shows it already in place, so returning feels instant rather than slow.
// A full reload is a new visit and plays it again.

let played = false

export function introPlayed() {
  return played
}

export function markIntroPlayed() {
  played = true
  document.documentElement.dataset.intro = "done"
}
