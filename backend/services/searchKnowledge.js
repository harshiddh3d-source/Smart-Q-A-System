const {
  searchDocuments,
} = require(
  "./vectorStore"
);

async function searchKnowledge(
  question
) {

  const documents =
    await searchDocuments(
      question,
      5
    );

  return documents.map(
    (doc) => ({
      content: doc,
    })
  );

}

module.exports =
  searchKnowledge;