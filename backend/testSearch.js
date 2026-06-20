const searchKnowledge = require("./services/searchKnowledge");

async function test() {
  const result = await searchKnowledge("Artificial");

  console.log(result);
}

test();