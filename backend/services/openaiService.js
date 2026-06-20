async function askAI(question, context = "") {

  if (context) {
    return context;
  }

  return "No relevant information found in the knowledge base.";
}

module.exports = askAI;