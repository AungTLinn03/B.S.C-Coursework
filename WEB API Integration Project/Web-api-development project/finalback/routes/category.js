const Router = require('koa-router');
const bodyParser = require('koa-bodyparser');
const model = require('../model/category');
const auth = require('../controllers/auth');

const router = Router({prefix: '/api/v1/category'});
const can = require('../permissions/users');

router.get('/', auth, getAll);
router.post('/', bodyParser(), auth, createCategory);
router.get('/:id([0-9]{1,})', auth, getById);
router.put('/:id([0-9]{1,})', bodyParser(), auth, updateCategory);
router.del('/:id([0-9]{1,})', auth, delById);

async function getAll(ctx) {
  const permission = can.readAll(ctx.state.user);
  if (!permission.granted) {
    ctx.status = 403;
  } else {
    const user = await model.getAll();
    if (user.length) {
      ctx.body = user;
    }    
  }
}


// async function getAll(ctx) {
//   let user = await model.getAll();
//   if (user.length) {
//     ctx.body = user;
//   }
// }

// async function getById(ctx) {
//   let id = ctx.params.id;
//   let user = await model.getById(id);
//   if (user.length) {
//     ctx.body = user[0];
//   }
// }

async function getById(ctx){
    const id = ctx.params.id;
    const result = await model.getById(id);
    if (result.length){
        const data = result[0]
        console.log(data);
        const permission = can.read(ctx.state.user, data);
        if (!permission.granted)
        {
            ctx.status = 403;
        }else{
            ctx.body = permission.filter(data);
        }
    }
}

// async function createUser(ctx) {
//   const body = ctx.request.body;
//   let result = await model.add(body);
//   if (result) {
//     ctx.status = 201;
//     ctx.body = {Author_id: result.insertId};
//   }
// }

async function createCategory(ctx){
    const body = ctx.request.body;
    const id = ctx.params.id;
    const result = await model.add(body);
    if(result.affectedRows){
        const id = result.insertId;
        ctx.status = 201;
        ctx.body = {ID: id, created: true, link: `${ctx.request.path}/${id}`};
    }
}

// async function updateUser(ctx) {
//   // TODO edit an existing article
//   const id = ctx.params.id;
//   const user = await model.getById(id);
// }

async function updateCategory(ctx){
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
  let user = await model.delById(id);
  if (user.length) {
    ctx.body = user[0];
  }
  
}

module.exports = router;

