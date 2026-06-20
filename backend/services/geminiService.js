const {
  GoogleGenerativeAI,
} = require("@google/generative-ai");

const genAI =
  new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
  );

async function askGemini(
  question,
  context
) {

  console.log(
    "API KEY EXISTS:",
    !!process.env.GEMINI_API_KEY
  );

  const model =
    genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

  const prompt = `
Context:
${context}

Question:
${question}

Answer:
`;

  const result =
    await model.generateContent(
      prompt
    );

  console.log(
    "FULL GEMINI RESPONSE:"
  );
  console.log(result);

  return (
    result.response.text() ||
    "Gemini returned empty response"
  );
}

module.exports =
  askGemini;