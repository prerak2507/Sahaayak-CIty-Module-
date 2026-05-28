const { GoogleGenerativeAI } = require("@google/generative-ai");

async function test() {
  const genAI = new GoogleGenerativeAI("AIzaSyDnvwKJO1zJU73xnVmkzdcvmO4oK8ee_NY");
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  try {
    console.log("Calling model...");
    const result = await model.generateContent("Say hello");
    console.log(result.response.text());
  } catch (error) {
    console.error("Error calling gemini-2.5-flash:");
    console.error(error);
  }
}
test();
