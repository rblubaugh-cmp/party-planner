//Constants

const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2610-FTB-CT-WEB-PT";
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;

const guestBase = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const guestCOHORT = "/2610-FTB-CT-WEB-PT";
const guestRESOURCE = "/guests";
const guestAPI = guestBase + guestCOHORT + guestRESOURCE;

const rsvpsBase = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const rsvpsCOHORT = "/2610-FTB-CT-WEB-PT";
const rsvpsRESOURCE = "/rsvps";
const rsvpsAPI = rsvpsBase + rsvpsCOHORT + rsvpsRESOURCE;

//State

let allParties = [];
let selectedParty = null;
let allGuests = [];
let allRSVPs = [];

async function getParties() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    console.log(result.data);
    allParties = result.data;
    render();
  } catch (error) {
    console.error(error);
  }
}

async function getParty(id) {
  try {
    const getId = await fetch(`${API}/${id}`);
    const resultId = await getId.json();
    selectedParty = resultId.data;
    render();
  } catch (error) {
    console.error(error);
  }
}

//GUESTS AND RSVPs
async function getGuests() {
  try {
    const response = await fetch(guestAPI);
    const result = await response.json();
    console.log(result.data);
    allGuests = result.data;
    render();
  } catch (error) {
    console.error(error);
  }
}

async function getRSVPs() {
  try {
    const response = await fetch(rsvpsAPI);
    const result = await response.json();
    console.log(result.data);
    allRSVPs = result.data;
    render();
  } catch (error) {
    console.error(error);
  }
}

//Components

function partyListItem(party) {
  const $li = document.createElement("li");
  if (selectedParty && selectedParty.id === party.id) {
    $li.classList.add("selected");
  }
  $li.innerHTML = `
        <a href="#selected"> ${party.name}</a>
    `;
  $li.addEventListener("click", () => getParty(party.id));

  return $li;
}

function partyList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("lineup");
  const $parties = allParties.map(partyListItem);
  $ul.replaceChildren(...$parties);

  return $ul;
}

function guestList() {
  const collectRSVPs = allRSVPs.filter(
    (rsvp) => rsvp.eventId === selectedParty.id,
  );
  const collectGuests = allGuests.filter((guest) =>
    collectRSVPs.some((rsvp) => guest.id === rsvp.guestId),
  );

  const $ul = document.createElement("ul");
  const $guests = collectGuests.map((guest) => {
    const $li = document.createElement("li");
    $li.textContent = guest.name;
    return $li;
  });
  $ul.replaceChildren(...$guests);
  return $ul;
}

function partyDetails() {
  if (!selectedParty) {
    const $p = document.createElement("p");
    $p.textContent =
      "To see the details of a party, please click on the party.";
    return $p;
  }
  const $section = document.createElement("section");
  $section.classList.add("party");

  $section.innerHTML = `
        <h3>${selectedParty.name} #${selectedParty.id}</h3>
        <figure>
            <p>${selectedParty.date.slice(0, 10)}</p>
            <p>${selectedParty.description}</p>
            <p>${selectedParty.location}</p>
        </figure>
    `;
  $section.append(guestList());
  return $section;
}

//Render

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
        <h1>Party Planner</h1>
        <main>
            <section>
                <h2>Upcoming Parties</h2>
                <partyList></partyList>
            </section>
            <section id="selected">
              <h2> Party Details </h2>
              <partyDetails></partyDetails>
              </section>
        </main>
    `;
  $app.querySelector("partyList").replaceWith(partyList());
  $app.querySelector("partyDetails").replaceWith(partyDetails());
}

//Init - Fin
async function init() {
  await getParties();
  await getGuests();
  await getRSVPs();
  render();
}

init();
