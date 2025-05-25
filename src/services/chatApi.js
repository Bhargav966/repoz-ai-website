// src/sources/chatApi.js
export async function sendChatMessageToAI(reportDetails, question) {
    const payload = {
      reportdetails: {
        reports: reportDetails,
      },
      question: question,
    };
  
    try {
      const response = await fetch(
        "https://aiinstantestimator-223a59f1e197.herokuapp.com/ask_ai/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
  
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
  
      const data = await response.json();
      return data.answer;
    } catch (error) {
      console.error("Error sending chat message:", error);
      throw error; // Re-throw the error for the component to handle
    }
  }

  