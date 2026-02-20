// src/App.jsx
import "./App.css";
import { useState } from "react";

const App = () => {
  const [team, setTeam] = useState([]);
  const [money, setMoney] = useState(100);
  const [zombieFighters, setZombieFighters] = useState([
    {
      id: 1,
      name: "Survivor",
      price: 12,
      strength: 6,
      agility: 4,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png",
    },
    {
      id: 2,
      name: "Scavenger",
      price: 10,
      strength: 5,
      agility: 5,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png",
    },
    {
      id: 3,
      name: "Shadow",
      price: 18,
      strength: 7,
      agility: 8,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png",
    },
    {
      id: 4,
      name: "Tracker",
      price: 14,
      strength: 7,
      agility: 6,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png",
    },
    {
      id: 5,
      name: "Sharpshooter",
      price: 20,
      strength: 6,
      agility: 8,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png",
    },
    {
      id: 6,
      name: "Medic",
      price: 15,
      strength: 5,
      agility: 7,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png",
    },
    {
      id: 7,
      name: "Engineer",
      price: 16,
      strength: 6,
      agility: 5,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png",
    },
    {
      id: 8,
      name: "Brawler",
      price: 11,
      strength: 8,
      agility: 3,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png",
    },
    {
      id: 9,
      name: "Infiltrator",
      price: 17,
      strength: 5,
      agility: 9,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png",
    },
    {
      id: 10,
      name: "Leader",
      price: 22,
      strength: 7,
      agility: 6,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png",
    },
  ]);

  const handleAddFighters = (fighter) => {
    //Check if able to afford the fighter
    if (money < fighter.price) {
      console.log("Not enough money");
      return;
    }
    //Add fighter to team
    const updateFighterTeam = [...team, fighter];
    setTeam(updateFighterTeam);
    //Remove fighter from zombieFighters
    const updateZombieFighters = zombieFighters.filter((el) => {
      if (el.id !== fighter.id) {
        return el;
      }
    });
    setZombieFighters(updateZombieFighters);
    //Update the money
    setMoney(money - fighter.price);
  };

  const handleRemoveFighter = (fighter) => {
    //Remove fighter from team
    const removeFighterTeam = team.filter((el) => {
      if (el.id !== fighter.id) {
        return el;
      }
    });
    setTeam(removeFighterTeam);
    //Add fighter to zombieFighters
    const addZombieFighter = [...zombieFighters, fighter];
    setZombieFighters(addZombieFighter);
    //Update money state
    setMoney(money + fighter.price);
  };

  let totalStrength = 0;
  let totalAgility = 0;
  if (team.length > 0) {
    team.forEach((x) => {
      totalStrength += x.strength;
      totalAgility += x.agility;
    });
  }

  return (
    <>
      <h2>Zombie Fighters</h2>
      <ul>
        {zombieFighters.map((fighter) => (
          <li key={fighter.id}>
            <img src={fighter.img} />
            <p>Name: {fighter.name}</p>
            <p>Price: {fighter.price}</p>
            <p>Strength: {fighter.strength}</p>
            <p>Agility: {fighter.agility}</p>
            <button onClick={() => handleAddFighters(fighter)}>Add</button>
          </li>
        ))}
      </ul>
      <h2>Money: {money}</h2>
      <h2>Team</h2>

      {team.length === 0 ? (
        "Pick some team members!"
      ) : (
        <ul>
          {team.map((fighter) => (
            <li key={fighter.id}>
              <img src={fighter.img} />
              <p>Name: {fighter.name}</p>
              <p>Price: {fighter.price}</p>
              <p>Strength: {fighter.strength}</p>
              <p>Agility: {fighter.agility}</p>
              <button onClick={() => handleRemoveFighter(fighter)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <h2>Total Strength: {totalStrength}</h2>
      <h2>Total Agility: {totalAgility}</h2>
    </>
  );
};

export default App;
