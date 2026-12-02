{
  // const phone1 = "Samsung";
  // const phone2 = "iPhone";
  // const phone3 = "Xiaomi";
  // const phones = ["Samsung", "iPhone", "Xiaomi"];
  // console.log(phones[0]); // Samsung
  // console.log(phones[2]); // Xiaomi
  // console.log(phones[5]); // undefined
  // console.log(phones[-1]); // undefined
  // console.log(phones.length); // 3
  // phones.push("Nokia");
  // console.log(phones);
  // console.log(phones.length); // 4
  // const randomIndex = Math.floor(Math.random() * phones.length);
  // console.log(phones[randomIndex]);
}
{
  // Workshop 4 — Practice
  // // PRACTICE 1 — Arrays (5 min)
  // const songs = ["Song A", "Song B", "Song C", "Song D"];
  // // a) Log the first song and the last song (use length for the last one).
  // console.log(songs[0]);
  // console.log(songs[songs.length - 1]);
  // console.log(songs.at(-1));
  // console.log(songs.at(-2));
  // // b) Add "Song E" to the end. Remove the last song again.
  // songs.push("Song E");
  // console.log(songs);
  // // c) Change "Song B" to "My favourite song". Log the array and its length.
  // songs[1] = "My favourite song";
  // console.log(songs);
}
{
  //   // PRACTICE 2 — Loops (7 min)
  //   const temps = [12, 18, 21, 9, 16, 24, 14];
  //   // a) Log every temperature with for...of.
  //   for (const t of temps) {
  //     console.log(`${t}C`);
  //   }
  //   // b) Add them all up and log the total.
  //   // c) Count how many days are warmer than 15.
  //   // d) Find the highest temperature (start with let max = temps[0]).
  //   let sum = 0;
  //   let warmerThan15 = 0;
  //   let max = temps[0];
  //   for (let idx = 0; idx < temps.length; idx++) {
  //     console.log(`Day ${idx + 1}: ${temps[idx]}C`);
  //     sum = sum + temps[idx];
  //     if (temps[idx] > 15) {
  //       warmerThan15++;
  //     }
  //     if (temps[idx] > max) {
  //       max = temps[idx];
  //     }
  //   }
  //   console.log(sum);
  //   console.log(warmerThan15);
  //   console.log(max);
}

const obj = {
  name: "Riste",
  age: 39,
  address: {
    street: "Prashka",
    number: 11,
    city: "Skopje",
  },
  hobbies: ["coding", "teaching", "parenting"],
};

obj.name = "Samardjiev"; // change value

console.log(obj.name); // Riste
console.log(obj.age); // 39
console.log(obj.address.street); // Prashka
console.log(obj.hobbies[1]); // teaching

const cities = [
  { name: "Skopje", lat: 41.99, lon: 21.43 },
  { name: "Ohrid", lat: 41.12, lon: 20.8 },
];

console.log(cities[1].lat); // Ohrid

// PRACTICE 3 — Objects (5 min)
// a) Create an object "student" with name, age and favouriteSubject. Log the name.

const student = {
  name: "Riste",
  age: 16,
  favSubject: "Geography",
};

console.log(student.name);
// b) Change the age. Add a new property "school".
student.age = 17;
student.school = "Dobri Daskalov";

console.log(student);

// c) Create an array of 3 objects { title, artist } for your favourite songs.
//    Loop over it and log "title — artist" with a template literal.

const songs = [
  { title: "Makedonsko Devojche", artist: "Narodna" },
  { title: "Dani California", artist: "RHCP" },
  { title: "Kraj", artist: "Karolina Gocheva" },
];

for (const song of songs) {
  console.log(`${song.title} — ${song.artist}`);
}

// PRACTICE 4 — Show it on the page (5 min)
// Show every song from the songs array as an <li> in #playlist
// (clear → loop → createElement → textContent → append).
