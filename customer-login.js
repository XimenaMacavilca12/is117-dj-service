const sessionKey = "good-times-dj-demo-customer";
const signIn = document.querySelector("#sign-in");
const signOut = document.querySelector("#sign-out");
const account = document.querySelector("#account");
const status = document.querySelector("#login-status");

const fromQuickQuote = new URLSearchParams(window.location.search).get("from") === "b";
const home = fromQuickQuote ? "quick-quote.html" : "./";
document.querySelector("#back-home").href = home;
document.querySelector("#account-quote").href = home + "#quote";

function showAccount(signedIn) {
  signIn.hidden = signedIn;
  account.hidden = !signedIn;
}

function updateSession(signedIn) {
  try {
    if (signedIn) {
      sessionStorage.setItem(sessionKey, "active");
    } else {
      sessionStorage.removeItem(sessionKey);
    }
    showAccount(signedIn);
    status.textContent = signedIn ? "Signed in to the demo account." : "Signed out of the demo account.";
    (signedIn ? signOut : signIn).focus();
  } catch {
    status.textContent = "This browser tab could not update your demo session.";
  }
}

try {
  showAccount(sessionStorage.getItem(sessionKey) === "active");
} catch {
  status.textContent = "Browser session storage is unavailable.";
}

signIn.addEventListener("click", () => updateSession(true));
signOut.addEventListener("click", () => updateSession(false));
