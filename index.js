/////////////////////////////////////////////////////
// Files
// const read = fs.readFileSync("./txt/append.txt", "utf-8");
// console.log(read);

// const txtOut = `This is our knowledge about avacado: ${read}. \n  Till date ${Date.now()}`;
// fs.writeFileSync("./txt/output.txt", txtOut);
// console.log("successfully written  ");

// asynchornous way
// fs.readFile("./txt/start.txt", "utf-8", (err, data) => {
//   fs.readFile("./txt/read-this.txt", "utf-8", (err, data1) => {
//     fs.readFile("./txt/output.txt", "utf-8", (err, data2) => {
//       fs.readFile("./txt/input.txt", "utf-8", (err, data3) => {
//         fs.readFile("./txt/final.txt", "utf-8", (err, data4) => {
//           fs.readFile("./txt/start.txt", "utf-8", (err, data5) => {
//             fs.readFile("./txt/final.txt", "utf-8", (err, data6) => {
//               fs.writeFile(
//                 "./txt/Final-output.txt",
//                 `Here is the final output: \n ${data} \n ${data1} \n ${data2} \n ${data3} \n ${data4} \n ${data5} \n ${data6}`,
//                 "utf-8",
//                 (err) => {
//                   if (err) throw err;
//                   console.log("File has been written ✔️");
//                 }
//               );
//             });
//           });
//         });
//       });
//     });
//   });
// });
// console.log("Reading file asynchronously 📖"); // first this will be printed

/////////////////////////////////////////////////////
// Server
const fs = require("fs");
const http = require("http");
const url = require("url");
const slugify = require("slugify");
const replaceTemplate = require("./modules/replaceTemplate");

const templateOverview = fs.readFileSync(
  `${__dirname}/templates/template_overview.html`,
  "utf-8"
);
const templateCard = fs.readFileSync(
  `${__dirname}/templates/template_card.html`,
  "utf-8"
);
const templateProduct = fs.readFileSync(
  `${__dirname}/templates/template_product.html`,
  "utf-8"
);
const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");
const dataObj = JSON.parse(data);
const slugs = dataObj.map((el) => slugify(el.productName, { lower: true }));
console.log(slugs);

const server = http.createServer((req, res) => {
  const { query, pathname } = url.parse(req.url, true);
  const pathName = pathname;

  // Overview page
  if (pathName === "/" || pathName === "/overview") {
    res.writeHead(200, { "Content-type": "text/html" });

    const cardsHtml = dataObj
      .map((el) => replaceTemplate(templateCard, el))
      .join("");
    const output = templateOverview.replace("{%PRODUCT_CARDS%}", cardsHtml);
    res.end(output);

    // Product page
  } else if (pathName === "/product") {
    console.log(query);
    res.writeHead(200, { "Content-type": "text/html" });
    const product = dataObj[query.id];
    const output = replaceTemplate(templateProduct, product);
    res.end(output);
    // APT
  } else if (pathName === "/api") {
    res.writeHead(200, { "Content-type": "application/json" });
    res.end(data);
  }
  // Not found
  else {
    res.writeHead(404, {
      "Content-type": "text/html",
      "my-own-header": "hello-world",
    });
    res.end("<h1>404! Page Not Found</h1>");
    // console.log for terminal, res.end for browser
  }
});
server.listen(3000, "127.0.0.1", () => {
  console.log("Server is listening on port 3000");
});
