const { ChromaClient } =
  require("chromadb");

const embedText =
  require("./embedText");

const client =
  new ChromaClient({
    path:
      "http://localhost:8000",
  });

let collection = null;

async function getCollection() {

  if (!collection) {

    try {

      collection =
        await client.getCollection({
          name:
            "knowledge_base",
        });

    } catch {

      collection =
        await client.createCollection({
          name:
            "knowledge_base",
          embeddingFunction: null,
        });

    }

  }

  return collection;
}

async function addDocument(
  id,
  text,
  metadata = {}
) {

  const collection =
    await getCollection();

  const embedding =
    await embedText(text);

  await collection.add({
    ids: [String(id)],
    embeddings: [embedding],
    documents: [text],
    metadatas: [metadata],
  });

}

async function searchDocuments(
  query,
  limit = 3
) {

  const collection =
    await getCollection();

  const embedding =
    await embedText(query);

  const results =
    await collection.query({
      queryEmbeddings:
        [embedding],
      nResults:
        limit,
    });

  return (
    results.documents?.[0] ||
    []
  );

}

module.exports = {
  addDocument,
  searchDocuments,
};