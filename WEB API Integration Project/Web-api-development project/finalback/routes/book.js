const Router = require('koa-router');
const bodyParser = require('koa-bodyparser');
const model = require('../model/book');

const router = Router({prefix: '/api/v1/book'});

const {validateBook} = require('../controllers/validation');

router.get('/', getAll);
router.post('/', bodyParser(), validateBook, createBook);
router.get('/:id([0-9]{1,})', getById);
router.put('/:id([0-9]{1,})', bodyParser(), validateBook, updateBook);
router.del('/:id([0-9]{1,})', delById);

async function getAll(ctx) {
  let book = await model.getAll();
  if (book.length) {
    ctx.body = book;
  }
}

async function getById(ctx) {
  let id = ctx.params.id;
  let book = await model.getById(id);
  if (book.length) {
    ctx.body = book[0];
  }
}

async function createBook(ctx) {
  const body = ctx.request.body;
  let result = await model.add(body);
  if (result) {
    ctx.status = 201;
    ctx.body = {Bood_id: result.insertId};
  }
}

// async function updateBook(ctx) {
//   // TODO edit an existing article
//   const id = ctx.request.id;
//   const book = await model.getById(id);
//   if (book.affectedRows) {
//     ctx.body = {Book_id: id, updated: true};
//   }
// }

// async function updateBook(ctx) {
//   // TODO edit an existing article
//   const id = ctx.params.id;
//   const book = await model.getById(id);
// }

async function updateBook(ctx){
    const id = ctx.params.id;
    const body = ctx.request.body;
    let result = await model.getById(id);
    if (result.length)
    {
        let user = result[0];
        //const {user_id, ...roles} = ctx.request.body;
        Object.assign(user, body);
        result = await model.update(user);
        if(result.affectedRows)
        {
            ctx.body = {ID: id, updated: true, link: ctx.request.path};
        }
    }
}

async function delById(ctx) {
  let id = ctx.params.id;
  let book = await model.delById(id);
  if (book.length) {
    ctx.body = book[0];
  }
  
}

module.exports = router;
