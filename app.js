// increase by the amount and stays the same for the number of year
let salary = 50_000;
for (let year = 1; year <= 10; year++) {
  if (year <= 3) {
    console.log("Your salary stays the same");
  } else if (year > 3 && year <= 6) {
    if (year == 4) {
      salary += 10_000;
    }
    console.log(`Your salary is now ${salary}`);
  } else {
    if (year == 7) {
      salary += 20_000;
    }
    console.log(`Your salary is now ${salary}`);
  }
}

// increase by the amount each year
salary = 50_000;
for (let year = 1; year <= 10; year++) {
  if (year <= 3) {
    console.log("Your salary stays the same");
  } else if (year > 3 && year <= 6) {
    salary += 10_000;
    console.log(`Your salary is now ${salary}`);
  } else {
    salary += 20_000;
    console.log(`Your salary is now ${salary}`);
  }
}
