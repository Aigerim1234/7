
function checkRUPhone(phone) {
  
  const phoneRegex = /^(\+7|8)?[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/;
  return phoneRegex.test(phone);
}


function checkKGIIN(iin) {
  const iinRegex = /^\d{14}$/;
  if (!iinRegex.test(iin)) return false;

  const day = parseInt(iin.slice(0, 2));
  const month = parseInt(iin.slice(2, 4));
  const year = parseInt(iin.slice(4, 6));

  
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;

  return true;
}


console.log(checkRUPhone("+7 (999) 123-45-67")); // true
console.log(checkRUPhone("89991234567"));        // true
console.log(checkRUPhone("12345"));             // false

console.log(checkKGIIN("01010112345678"));       // true
console.log(checkKGIIN("123456"));               // false
