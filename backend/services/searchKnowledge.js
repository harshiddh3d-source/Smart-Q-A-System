const db =
  require("../config/db");

async function searchKnowledge(
  question
) {

  const words =
    question
      .toLowerCase()
      .split(" ");

  const [rows] =
    await db.execute(
      `
      SELECT *
      FROM knowledge_base
      `
    );

  const scoredRows =
    rows.map((row) => {

      let score = 0;

      const text =
        (
          row.title +
          " " +
          row.content
        ).toLowerCase();

      words.forEach(
        (word) => {

          if (
            text.includes(word)
          ) {
            score++;
          }

        }
      );

      return {
        ...row,
        score,
      };

    });

  return scoredRows
    .filter(
      (row) =>
        row.score > 0
    )
    .sort(
      (a, b) =>
        b.score - a.score
    )
    .slice(0, 5);

}

module.exports =
  searchKnowledge;