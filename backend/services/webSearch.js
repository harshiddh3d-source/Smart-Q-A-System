const { tavily } =
  require("@tavily/core");

const client = tavily({
  apiKey:
    process.env.TAVILY_API_KEY,
});

async function webSearch(
  query
) {

  try {

    const result =
      await client.search(
        query,
        {
          searchDepth:
            "advanced",
          maxResults: 5,
        }
      );

    return result.results
      .map(
        (item) =>
          item.content
      )
      .join("\n\n");

  } catch (error) {

    console.error(
      "Tavily Error:",
      error
    );

    return "";
  }
}

module.exports =
  webSearch;