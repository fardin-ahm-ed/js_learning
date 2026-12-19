let isLoggedIn = true;
let age = 15;

if (isLoggedIn === true) {
  console.log('Access Dashboard');
  if (age > 18) {
    console.log('He is adult...');
  } else {
    console.log('he is immature..');
  }
} else {
  console.log('Please log in first...');
}