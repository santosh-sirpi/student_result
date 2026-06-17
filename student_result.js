function main() {
  const name = 'Rahul';
  const age = 22;
  const department = 'CSE';

  const m1 = 80;
  const m2 = 85;
  const m3 = 90;

  const avg = (m1 + m2 + m3) / 3;
  let grade = 'F';
  if (avg >= 90) grade = 'A';
  else if (avg >= 75) grade = 'B';
  else if (avg >= 60) grade = 'C';
  else if (avg >= 50) grade = 'D';

  console.log(`Student Name: ${name}`);
  console.log(`Age: ${age}`);
  console.log(`Grade: ${grade}`);
  console.log(`Department: ${department}`);
  console.log('');

  const nums = [];
  let stoppedAt = null;
  for (let i = 1; i <= 7; i++) {
    if (i === 3) continue;
    if (i === 7) { stoppedAt = 7; break; }
    nums.push(i);
  }

  console.log('Numbers:');
  console.log(nums.join(' '));
  if (stoppedAt) console.log('\nLoop stopped at ' + stoppedAt);
}

main();

