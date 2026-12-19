// ltr homework
// products => https://dummyjson.com/products
// users => https://dummyjson.com/users
// posts => https://dummyjson.com/posts

// 1. products nomi va narxini chiqarish
fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    console.log("1. Products nomi va narxi");
    data.products.forEach((product) => {
      console.log(product.title, product.price);
    });
  });

// 2. products rasmlarini chiqarish
fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    console.log("2. Products rasmlari");
    data.products.forEach((product) => {
      console.log(product.images);
    });
  });

// 3. narxi 500 dan katta products
fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    console.log("3. Narxi 500 dan katta products");
    console.log(data.products.filter((product) => product.price > 500));
  });

// 4. ratingi 4.5 dan katta products
fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    console.log("4. Ratingi 4.5 dan katta products");
    console.log(data.products.filter((product) => product.rating > 4.5));
  });

// 5. eng qimmat product
fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    let sorted = data.products.sort((a, b) => b.price - a.price);
    console.log("5. Eng qimmat product");
    console.log(sorted[0]);
  });

// 6. eng arzon product
fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    let sorted = data.products.sort((a, b) => a.price - b.price);
    console.log("6. Eng arzon product");
    console.log(sorted[0]);
  });

// 7. userlar ismi va yoshi
fetch("https://dummyjson.com/users")
  .then((res) => res.json())
  .then((data) => {
    console.log("7. Users ismi va yoshi");
    data.users.forEach((user) => {
      console.log(user.firstName, user.age);
    });
  });

// 8. yoshi 25 dan katta userlar
fetch("https://dummyjson.com/users")
  .then((res) => res.json())
  .then((data) => {
    console.log("8. Yoshi 25 dan katta userlar");
    console.log(data.users.filter((user) => user.age > 25));
  });

// 9. postlarni title va body si
fetch("https://dummyjson.com/posts")
  .then((res) => res.json())
  .then((data) => {
    console.log("9. Posts title va body");
    data.posts.forEach((post) => {
      console.log(post.title, post.body);
    });
  });

// 10. category bo'yicha guruhlash
fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    let category = {};
    data.products.forEach((product) => {
      if (category[product.category]) {
        category[product.category] += 1;
      } else {
        category[product.category] = 1;
      }
    });
    console.log("10. Category bo'yicha products soni");
    console.log(category);
  });
