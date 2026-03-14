// Diamond pattern: 5 lines top, 4 lines bottom
const n = 5;

// Top half (including middle line)
for (let i = 0; i < n; i++) {
  let line = "";
  // Leading spaces
  for (let s = 0; s < n - 1 - i; s++) {
    line += " ";
  }
  if (i === 0) {
    line += "*";
  } else {
    line += "*";
    for (let m = 0; m < 2 * i - 1; m++) {
      line += " ";
    }
    line += "*";
  }
  console.log(line);
}

// Bottom half
for (let j = 1; j < n; j++) {
  let line = "";
  // Leading spaces
  for (let s = 0; s < j; s++) {
    line += " ";
  }
  if (j === n - 1) {
    line += "*";
  } else {
    line += "*";
    const midSpaces = 2 * (n - 1 - j) - 1;
    for (let m = 0; m < midSpaces; m++) {
      line += " ";
    }
    line += "*";
  }
  console.log(line);
}
