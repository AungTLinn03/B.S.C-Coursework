const Router = require('koa-router');
const bodyParser = require('koa-bodyparser');
const model = require('../model/author');

const router = Router({prefix: '/api/v1/author'});

const {validateAuthor} = require('../controllers/authorval');

router.get('/', getAll);
router.post('/', bodyParser(), validateAuthor, createAuthor);
router.get('/:id([0-9]{1,})', getById);
router.put('/:id([0-9]{1,})', bodyParser(), validateAuthor, updateAuthor);
router.del('/:id([0-9]{1,})', delById);

async function getAll(ctx) {
  let author = await model.getAll();
  if (author.length) {
    ctx.body = author;
  }
}

async function getById(ctx) {
  let id = ctx.params.id;
  let author = await model.getById(id);
  if (author.length) {
    ctx.body = author[0];
  }
}

async function createAuthor(ctx) {
  const body = ctx.request.body;
  let result = await model.add(body);
  if (result) {
    ctx.status = 201;
    ctx.body = {Author_id: result.insertId};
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

// async function updateAuthor(ctx) {
//   // TODO edit an existing article
//   const id = ctx.params.id;
//   const author = await model.getById(id);
// }
async function updateAuthor(ctx){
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
  let author = await model.delById(id);
  if (author.length) {
    ctx.author = review[0];
  }
  
}

module.exports = router;



// const Router = require('koa-router');
// const bodyParser = require('koa-bodyparser');
// const model = require('../model/author');

// const router = Router({prefix: '/api/v1/author'});

// router.get('/', getAll);
// router.post('/', bodyParser(), createAuthor);
// router.get('/:id([0-9]{1,})', getById);
// router.put('/:id([0-9]{1,})', bodyParser(), updateAuthor);
// router.del('/:id([0-9]{1,})', delById);

// async function getAll(ctx) {
//   let author = await model.getAll();
//   if (author.length) {
//     ctx.body = author;
//   }
// }

// async function getById(ctx) {
//   let id = ctx.params.id;
//   let author = await model.getById(id);
//   if (author.length) {
//     ctx.body = author[0];
//   }
// }

// async function createAuthor(ctx) {
//   const body = ctx.request.body;
//   let result = await model.add(body);
//   if (result) {
//     ctx.status = 201;
//     ctx.body = {Author_id: result.insertId};
//   }
// }

// async function updateAuthor(ctx) {
//   // TODO edit an existing article
//   const id = ctx.params.id;
//   const book = await model.getById(id);
// }

// async function delById(ctx) {
//   let id = ctx.params.id;
//   let author = await model.delById(id);
//   if (author.length) {
//     ctx.body = author[0];
//   }
  
// }

// module.exports = router;



