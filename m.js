class Team {
  constructor(name) {
    this.name = name;
    this.played = 0;
    this.wins = 0;
    this.draws = 0;
    this.losses = 0;
    this.goalsFor = 0;
    this.goalsAgainst = 0;
  }

  get goalDifference() {
    return this.goalsFor - this.goalsAgainst;
  }

  get points() {
    return this.wins * 3 + this.draws;
  }
}

function recordMatch(home, away, homeGoals, awayGoals) {
  home.played++;
  away.played++;
  home.goalsFor += homeGoals;
  home.goalsAgainst += awayGoals;
  away.goalsFor += awayGoals;
  away.goalsAgainst += homeGoals;

  if (homeGoals > awayGoals) {
    home.wins++;
    away.losses++;
  } else if (awayGoals > homeGoals) {
    away.wins++;
    home.losses++;
  } else {
    home.draws++;
    away.draws++;
  }
}

// Initialize clubs
const table = [
  new Team("FC Barcelona"),
  new Team("Real Madrid"),
  new Team("Atletico Madrid"),
  new Team("Real Betis"),
];

// Record sample match results
recordMatch(table[0], table[1], 3, 1); // Barcelona 3 - 1 Real Madrid
recordMatch(table[2], table[3], 1, 1); // Atletico 1 - 1 Real Betis
recordMatch(table[1], table[2], 2, 0); // Real Madrid 2 - 0 Atletico
recordMatch(table[3], table[0], 1, 2); // Real Betis 1 - 2 Barcelona

// Sort by Points -> Goal Difference -> Goals For
table.sort((a, b) => {
  if (b.points !== a.points) return b.points - a.points;
  if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
  return b.goalsFor - a.goalsFor;
});

// Display formatted table in console
console.table(
  table.map((t) => ({
    Club: t.name,
    MP: t.played,
    W: t.wins,
    D: t.draws,
    L: t.losses,
    GD: t.goalDifference,
    Pts: t.points,
  }))
);
