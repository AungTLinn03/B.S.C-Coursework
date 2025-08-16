const Router = require('koa-router');
const bodyParser = require('koa-bodyparser');
const model = require('../model/review');

const router = Router({prefix: '/api/v1/review'});

const {validateReview} = require('../controllers/reviewval');

router.get('/', getAll);
router.post('/', bodyParser(), validateReview, createReview);
router.get('/:id([0-9]{1,})', getById);
router.put('/:id([0-9]{1,})', bodyParser(), validateReview, updateReview);
router.del('/:id([0-9]{1,})', delById);

async function getAll(ctx) {
  let review = await model.getAll();
  if (review.length) {
    ctx.body = review;
  }
}

async function getById(ctx) {
  let id = ctx.params.id;
  let review = await model.getById(id);
  if (review.length) {
    ctx.body = review[0];
  }
}

async function createReview(ctx) {
  const body = ctx.request.body;
  let result = await model.add(body);
  if (result) {
    ctx.status = 201;
    ctx.body = {Review_id: result.insertId};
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

// async function updateReview(ctx) {
//   // TODO edit an existing article
//   const id = ctx.params.id;
//   const review = await model.getById(id);
// }

async function updateReview(ctx){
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
  let review = await model.delById(id);
  if (review.length) {
    ctx.review = review[0];
  }
  
}

module.exports = router;
