// Market value increased by 10% (MAP)
// Companies founded before 2000 (FILTER)
// Total market value of companies founded before 2000 (REDUCE)

const companies = [
  { name: "Samsung", marketValue: 50, CEO: "Kim Hyun Suk", foundedOn: 1938 },
  { name: "Microsoft", marketValue: 415, CEO: "Satya Nadella", foundedOn: 1975 },
  { name: "Intel", marketValue: 117, CEO: "Brian Krzanich", foundedOn: 1968 },
  { name: "Facebook", marketValue: 383, CEO: "Mark Zuckerberg", foundedOn: 2004 },
  { name: "Spotify", marketValue: 30, CEO: "Daniel Ek", foundedOn: 2006 },
  { name: "Apple", marketValue: 845, CEO: "Tim Cook", foundedOn: 1976 },
];

// Increase market value by 10%
const upMarketValue = function (company) {
  company.marketValue = parseFloat((company.marketValue * (1 + 10 / 100)).toFixed(2));
  return company;
};

// Filter companies founded before 2000
const filterOldCompanies = company => company.foundedOn < 2000;

// Sum market value of companies
const marketValueOldCompanies = (acc, current) => acc + current.marketValue;

// Pipeline: MAP → FILTER → REDUCE
const totalMarketValueOldCompanies = companies
  .map(upMarketValue)
  .filter(filterOldCompanies)
  .reduce(marketValueOldCompanies, 0);

console.log("Total market value of companies founded before 2000 (with +10%):", totalMarketValueOldCompanies);