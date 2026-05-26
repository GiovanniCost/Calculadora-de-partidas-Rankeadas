function calculatePlayerWins(victorie, defeat) {
  let playerWins = victorie - defeat;
  return playerWins;
}

function measureLevel(level) {
  let over = level;
  switch (true) {
    case level < 10:
      level = "ferro";
      break;
    case level <= 20:
      level = "Bronze";
      break;
    case level <= 50:
      level = "Prata";
      break;
    case level <= 80:
      level = "Ouro";
      break;
    case level <= 90:
      level = "Diamante";
      break;
    case level <= 100:
      level = "Lendário";
      break;
    default:
      level = "Imortal";
      break;
  }
  console.log(`O Herói tem de saldo de ${over} está no nível de ${level}`);
}

console.log(measureLevel(calculatePlayerWins(150, 5)));
