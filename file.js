// async and await

// when we add async keyword in front of an any function
// it will be not a normal function
// it will must return a promise

// await can only be used in async function

async function getData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await response.json(); // it will return a promise and convert it into json
  return data; // it will return a promise
}

// it will return a promise
console.log(getData());

// so we can use .then and .catch to handle the promise response
getData()
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });
