// break
// for (let i = 1; i <= 20; i++) {
//   if (i === 7) {
//     console.log(i, 'inside break');
//     break;
//   }
//   console.log(i, 'outside break');
// }
// continue
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    continue;
  }
  console.log(i, 'outside continue');
}