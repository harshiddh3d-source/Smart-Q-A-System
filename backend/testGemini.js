require("dotenv").config();

const {
  GoogleGenerativeAI,
} = require("@google/generative-ai");

async function test() {
  try {
    console.log(
      "KEY EXISTS:",
      !!process.env.GEMINI_API_KEY
    );

    const genAI =
      new GoogleGenerativeAI(
        process.env.GEMINI_API_KEY
      );

    const model =
      genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

    const result =
      await model.generateContent(
        "What is Artificial Intelligence?"
      );

    console.log(
      "ANSWER:"
    );
    console.log(
      result.response.text()
    );

  } catch (error) {
    console.error(
      "ERROR:"
    );
    console.error(error);
  }
}

test();