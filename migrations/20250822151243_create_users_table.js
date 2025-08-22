exports.up = function (knex) {
  return knex.schema.createTable("users", (table) => {
    table.increments("id").primary();
    table.string("username", 50).unique().notNullable();
    table.string("password").notNullable();
    table.enu("role", ["admin", "user"]).defaultTo("user");
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable("users");
};
