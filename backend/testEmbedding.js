const { pipeline } =
  require("@xenova/transformers");

async function test() {

  console.log(
    "Loading model..."
  );

  const extractor =
    await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2"
    );

  console.log(
    "Model loaded!"
  );

  const output =
    await extractor(
      "Artificial Intelligence",
      {
        pooling: "mean",
        normalize: true,
      }
    );

  console.log(
    "Embedding length:",
    output.data.length
  );

}

test();