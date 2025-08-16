const Koa = require('koa');
const app = new Koa();

const special =require('./routes/special.js');
const books = require('./routes/book.js');
const authors =require('./routes/author.js');
const users = require('./routes/users.js');
const categorys = require('./routes/category.js');
const reviews = require('./routes/review.js');
const orders = require('./routes/order.js');
const purchase = require('./routes/purchase.js');

app.use(special.routes());
app.use(books.routes());
app.use(authors.routes());
app.use(users.routes());
app.use(categorys.routes());
app.use(reviews.routes());
app.use(orders.routes());
app.use(purchase.routes());

let port = process.env.PORT || 3000;

app.listen(port);


// const Koa = require('koa');
// const bodyParser = require('koa-bodyparser');
// const app = new Koa();

// //const special = require('./routes/special.js')
// const book = require('./routes/book.js');

// //app.use(special.routes());
// app.use(book.routes());

// let port = process.env.PORT || 3000;

// app.listen(port);
