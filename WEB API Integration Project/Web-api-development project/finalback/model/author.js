const db = require('../helpers/database');

exports.getById = async function getById (id) {
  let query = "SELECT * FROM author WHERE author_id = ?";
  let values = [id];
  let data = await db.run_query(query, values);
  return data;
}

exports.getAll = async function getAll (page, limit, order) {
  let query = "SELECT * FROM author;";
  let data = await db.run_query(query);
  return data;
}

exports.add = async function add (author) {
  let query = "INSERT INTO author SET ?";
  let data = await db.run_query(query, author);
  return data;
}

exports.update = async function update (author) {
  let query = "UPDATE author SET? WHERE author_id = ?;";
  let values = [author, author.author_id];
  let data = await db.run_query (query,values);
  return data;
}

exports.delById = async function delById (id) {
  let query = "DELETE FROM author WHERE author_id =?;";
  let values = [id];
  let data = await db.run_query(query, values);
  return data;
}



