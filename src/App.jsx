import "./App.css";
// import { useState } from "react";
// import HelloWorld from "./HelloWorld.jsx";
// import Component from "./Component.jsx";

const people = [
  "Creola Katherine Johnson: mathematician",
  "Mario José Molina-Pasquel Henríquez: chemist",
  "Mohammad Abdus Salam: physicist",
  "Percy Lavon Julian: chemist",
  "Subrahmanyan Chandrasekhar: astrophysicist",
];

function List() {
  const listItems = people.map((person) => <li>{person}</li>);

  return <ul>{listItems}</ul>;
}
function App() {
  return <List />;
}

export default App;
